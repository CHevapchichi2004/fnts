import { Type } from "class-transformer";
import { ArrayUnique, IsArray, IsEnum, IsNotEmpty, IsNumber, Min, ValidateNested } from "class-validator";
import { sizeEnum } from "generated/prisma";

export class SizeQuantityDto {
    @IsEnum(sizeEnum, { message: 'Size must be one of: S, M, L, XL' })
    @IsNotEmpty()
    size: sizeEnum;

    @IsNumber()
    @Min(0, { message: 'Quantity must be at least 0' })
    quantity: number;
}

export class CreateSizesDto {
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => SizeQuantityDto)
    @ArrayUnique((item: SizeQuantityDto) => item.size, {
        message: 'Duplicate sizes are not allowed'
    })
    sizes: SizeQuantityDto[];
}
