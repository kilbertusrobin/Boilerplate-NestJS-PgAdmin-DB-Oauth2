import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from './entities/profile.entity';
import { CreateProfileDto } from './dtos/create-profile.dto';
import { UpdateProfileDto } from './dtos/update-profile.dto';
import { ProfileDto } from './dtos/profile.dto';
import { ProfileMapper } from './mapper/profile.mapper';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>,
  ) {}

  async create(
    createProfileDto: CreateProfileDto,
    userId: string,
  ): Promise<ProfileDto> {
    const existingProfile = await this.profileRepository.findOne({
      where: { user: { id: userId } },
    });

    if (existingProfile) {
      throw new ConflictException('Profile already exists for this user');
    }

    if (createProfileDto.username) {
      const existingUsername = await this.profileRepository.findOne({
        where: { username: createProfileDto.username },
      });

      if (existingUsername) {
        throw new ConflictException('Username already taken');
      }
    }

    const profile = this.profileRepository.create({
      ...createProfileDto,
      user: { id: userId },
    });

    const savedProfile = await this.profileRepository.save(profile);
    return ProfileMapper.toDto(savedProfile);
  }

  async findAll(): Promise<ProfileDto[]> {
    const profiles = await this.profileRepository.find({
      relations: ['user'],
    });
    return ProfileMapper.toDtoArray(profiles);
  }

  async findOne(id: string): Promise<ProfileDto> {
    const profile = await this.profileRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException(`Profile with ID ${id} not found`);
    }

    return ProfileMapper.toDto(profile);
  }

  async findByUserId(userId: string): Promise<ProfileDto> {
    const profile = await this.profileRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException(`Profile for user ${userId} not found`);
    }

    return ProfileMapper.toDto(profile);
  }

  async update(
    id: string,
    updateProfileDto: UpdateProfileDto,
  ): Promise<ProfileDto> {
    const profile = await this.profileRepository.findOne({ where: { id } });

    if (!profile) {
      throw new NotFoundException(`Profile with ID ${id} not found`);
    }

    if (
      updateProfileDto.username &&
      updateProfileDto.username !== profile.username
    ) {
      const existingUsername = await this.profileRepository.findOne({
        where: { username: updateProfileDto.username },
      });

      if (existingUsername) {
        throw new ConflictException('Username already taken');
      }
    }

    Object.assign(profile, updateProfileDto);
    const updatedProfile = await this.profileRepository.save(profile);
    return ProfileMapper.toDto(updatedProfile);
  }

  async remove(id: string): Promise<void> {
    const profile = await this.profileRepository.findOne({ where: { id } });

    if (!profile) {
      throw new NotFoundException(`Profile with ID ${id} not found`);
    }

    await this.profileRepository.remove(profile);
  }
}
