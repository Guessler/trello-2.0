import { IsEmail, IsString, MinLength } from 'class-validator';
export class CreateAuthDto {
  id: string;
  @IsString()
  @MinLength(2, { message: 'Имя должно содержать хотя бы 2 символа' })
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8, { message: 'Пароль должен содержать минимум 8 символов' })
  password: string;
}
