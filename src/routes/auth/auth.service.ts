import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../user/entities/user.entity';
import { Profile } from '../profile/entities/profile.entity';
import { AuthResponseDto } from './dtos/auth-response.dto';
import { UserMapper } from '../user/mapper/user.mapper';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>,
    private jwtService: JwtService,
  ) {}

  async googleLogin(req: any): Promise<AuthResponseDto> {
    if (!req.user) {
      throw new UnauthorizedException('No user from google');
    }

    const { googleId, email, picture } = req.user;

    let user = await this.userRepository.findOne({
      where: { googleId },
      relations: ['profile'],
    });

    if (!user) {
      user = await this.userRepository.findOne({
        where: { email },
        relations: ['profile'],
      });

      if (user) {
        user.googleId = googleId;
        user.refreshToken = req.user.refreshToken;
        await this.userRepository.save(user);
      } else {
        const newUser = this.userRepository.create({
          email,
          googleId,
          refreshToken: req.user.refreshToken,
        });

        user = await this.userRepository.save(newUser);

        const profile = this.profileRepository.create({
          user,
          avatarUrl: picture || null,
        });

        await this.profileRepository.save(profile);

        user.profile = profile;
      }
    } else {
      user.refreshToken = req.user.refreshToken;
      await this.userRepository.save(user);
    }

    const accessToken = this.generateAccessToken(user);

    return {
      user: UserMapper.toDto(user),
      accessToken,
    };
  }

  private generateAccessToken(user: User): string {
    const payload = { email: user.email, sub: user.id };
    return this.jwtService.sign(payload);
  }

  async validateUser(userId: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['profile'],
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return user;
  }
}
