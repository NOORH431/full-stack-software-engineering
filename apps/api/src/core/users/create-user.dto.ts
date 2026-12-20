
import { IsEmail, IsOptional, IsString, Length } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @Length(2, 50)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @Length(2, 200)
  bio: string;

  @IsOptional()
  @IsString({ each: true })
  skills?: string[];
}
