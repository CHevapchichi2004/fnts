import { PartialType } from '@nestjs/mapped-types';
import { CreateSizesDto } from './sizes.dto';

export class UpdateSizeDto extends PartialType(CreateSizesDto) { }
