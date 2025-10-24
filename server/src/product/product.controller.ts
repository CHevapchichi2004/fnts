import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFiles, Put, Query } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { FilesValidationPipe } from 'src/pipes/files.pipe';
import { FormDataInterceptor } from 'src/interceptors/sizes.interceptor';
import { PaginatedProductQuerry } from './dto/paginated.querry.dto';
import { dot } from 'node:test/reporters';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) { }

  @Post()
  @UseInterceptors(FormDataInterceptor, FilesInterceptor('images'))
  create(
    @Body() createProductDto: CreateProductDto,
    @UploadedFiles(FilesValidationPipe.strict(4, 5)) images: Express.Multer.File[]
  ) {
    return this.productService.create(createProductDto, images);
  }

  @Get('/category/:id/pag')
  findAll(@Param('id') id: string, @Query() dto: PaginatedProductQuerry) {
    console.log('tuta')
    return this.productService.findAllById(id, dto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productService.findById(id);
  }



  @Patch(':id')
  @UseInterceptors(FilesInterceptor('images'))
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto, @UploadedFiles(FilesValidationPipe.optional(4, 5)) images: Express.Multer.File[]) {
    return this.productService.update(id, updateProductDto, images);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productService.remove(id);
  }

}
