import { IsString, IsEmail, MinLength, IsOptional, Matches } from 'class-validator';

export class CreateUserDto {
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8)
    @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, { message: 'password is too weak. It must contain upper, lower, and number/symbol' })
    password: string;

    @IsString()
    @IsOptional()
    name?: string;
}
