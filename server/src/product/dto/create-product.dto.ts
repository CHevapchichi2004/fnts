import { Transform } from "class-transformer"
import { IsEnum, IsNotEmpty, IsNumber, isNumber, IsNumberString, IsOptional, IsString, Min } from "class-validator"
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
}



