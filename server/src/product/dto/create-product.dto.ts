import { Transform } from "class-transformer"
import { IsEnum, IsNotEmpty, IsNumber, isNumber, IsNumberString, IsOptional, IsString, MaxLength, Min, MinLength } from "class-validator"
import { CategoryEnum, SexEnum } from "generated/prisma"

export class CreateProductDto {
    @IsString({ message: 'Name value must be string.' })
    @IsNotEmpty({ message: 'Name cant be empty.' })
    name: string
    @Transform(({ value }) => parseInt(value, 10))
    @IsNumber({}, { message: 'Price must be a number.' })
    @Min(0, { message: 'Price cant be negative.' })
    price: number
    @IsString({ message: 'Category value must be string.' })
    @IsNotEmpty({ message: 'Category cant be empty.' })
    category: string
    @IsNotEmpty({ message: 'Description cant be emmty.' })
    @MinLength(10, { message: 'Description must be longer than 6.' })
    @MaxLength(300, { message: 'Description must be no more than 300.' })
    description: string
}



