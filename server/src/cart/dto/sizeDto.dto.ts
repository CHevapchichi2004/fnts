import { IsEnum, IsNotEmpty } from "class-validator";
import { sizeEnum } from "generated/prisma";

export class AddOrRemoveToCatdDto {
    @IsNotEmpty({ message: 'Size field cant be empty.' })
    @IsEnum(sizeEnum, { message: `Invalid size. ChoosThis category does not exist. Select a category from the list: ${Object.values(sizeEnum)}` })
    size: sizeEnum
}