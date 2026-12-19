import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator"

export class RegisterDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    @MaxLength(50)
    firstName: string

    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    @MaxLength(50)
    lastName: string

    @IsEmail()
    @MaxLength(50)
    email: string

    @IsString()
    @MinLength(8)
    @MaxLength(128)
    password: string
}

export class LoginDto {
    @IsEmail()
    email: string

    @IsString()
    @IsNotEmpty()
    password: string
}