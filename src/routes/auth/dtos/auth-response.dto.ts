import { UserDto } from '../../user/dtos/user.dto';

export class AuthResponseDto {
  user: UserDto;
  accessToken: string;
}
