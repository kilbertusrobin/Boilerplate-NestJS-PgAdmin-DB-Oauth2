import { Profile } from '../entities/profile.entity';
import { ProfileDto } from '../dtos/profile.dto';

export class ProfileMapper {
  static toDto(profile: Profile): ProfileDto {
    const dto = new ProfileDto();
    dto.id = profile.id;
    dto.firstName = profile.firstName;
    dto.lastName = profile.lastName;
    dto.username = profile.username;
    dto.avatarUrl = profile.avatarUrl;
    dto.createdAt = profile.createdAt;
    dto.updatedAt = profile.updatedAt;
    return dto;
  }

  static toDtoArray(profiles: Profile[]): ProfileDto[] {
    return profiles.map((profile) => this.toDto(profile));
  }
}
