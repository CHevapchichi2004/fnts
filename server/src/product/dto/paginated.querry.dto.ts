import { Transform } from "class-transformer";
import { IsNumber, IsOptional, Max, Min } from "class-validator";

export class PaginatedProductQuerry {
    @IsOptional()
    @IsNumber()
    @Min(1)
    @Transform(({ value }) => {
        const num = parseInt(value, 10);
        return isNaN(num) ? 1 : num;
    })
    page: number = 1;

    @IsOptional()
    @IsNumber()
    @Min(1)
    @Max(100)
    @Transform(({ value }) => {
        const num = parseInt(value, 10);
        return isNaN(num) ? 20 : num;
    })
    limit: number = 20;
}