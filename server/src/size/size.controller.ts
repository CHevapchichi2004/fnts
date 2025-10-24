import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { SizeService } from './size.service';
import { CreateSizesDto } from './dto/sizes.dto';
import { UpdateSizeDto } from './dto/update-size.dto';

@Controller('size')
export class SizeController {
  constructor(private readonly sizeService: SizeService) { }

  @Post(':productId')
  async updateSizes(
    @Param('productId') productId: string,
    @Body() dto: CreateSizesDto,
  ) {
    return this.sizeService.create(productId, dto);
  }

  @Put()

  @Get()
  findAll() {
    return this.sizeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sizeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSizeDto: UpdateSizeDto) {
    return this.sizeService.update(+id, updateSizeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sizeService.remove(+id);
  }
}
