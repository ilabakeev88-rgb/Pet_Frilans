import { IsEmail, IsString, IsOptional } from 'class-validator';

export class CreateUserDto {
    @IsEmail()
    email: string;

    @IsString()
    password: string;

    @IsString()
    role: string;

    @IsOptional()
    @IsString()
    firstName?: string;

    @IsOptional()
    @IsString()
    lastName?: string;
}
export class LoginDto {
    @IsEmail()
    email: string;

    @IsString()
    password: string;
}
