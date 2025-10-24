import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

export class CreateUserDto {
    @IsNotEmpty({ message: "Email field must not be an empty." })
    @IsString({ message: "Email must be a string." })
    @IsEmail({}, { message: "Invalid Email. Please, check your data." })
    email: string

    @IsNotEmpty({ message: "Password field must not be an empty." })
    @IsString({ message: "Password must be a string." })
    @MinLength(6, { message: "Password length must be greater than 6." })
    password: string

    @IsNotEmpty({ message: "Password field must not be an empty." })
    @IsString({ message: "Password must be a string." })
    @MinLength(3, { message: "Name length must be greater than 6." })
    username: string
}
