import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CategoryCreateDto } from './dto/category.dto';
import { SexEnum } from 'generated/prisma';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) { }

  @Post()
  create(@Body() dto: CategoryCreateDto) {
    return this.categoryService.create(dto)
  }

  @Get(':sex')
  findBySex(@Param('sex') sex: SexEnum) {
    return this.categoryService.findBySex(sex)
  }

  @Get(':id')
  findById(@Param('id') { id }: { id: string }) {
    return this.categoryService.findById(id)
  }
}
