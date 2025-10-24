import { IsEnum, IsNotEmpty, IsString } from "class-validator"
import { SexEnum } from "generated/prisma"

export class CategoryCreateDto {
    @IsString({ message: 'Name value must be string.' })
    @IsNotEmpty({ message: 'Name cant be empty.' })
    name: string

    @IsEnum(SexEnum, { message: 'Unavailable sex, choose from MALE, FEMALE, UNI.' })
    sex: SexEnum
}