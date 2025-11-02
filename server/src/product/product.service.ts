import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PhotoStorageService } from 'src/photo-storage/photo.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { SizeQuantityDto } from '../size/dto/sizes.dto';
import { CategoryService } from 'src/category/category.service';
import { PaginatedProductQuerry } from './dto/paginated.querry.dto';

@Injectable()
export class ProductService {
  constructor(private readonly photoService: PhotoStorageService, private readonly prisma: PrismaService, private readonly categoryService: CategoryService) { }
  async create(createProductDto: CreateProductDto, images: Express.Multer.File[]) {
    const { name, price, category, description } = createProductDto

    let categoryCandidate = await this.categoryService.findById(category)

    if (!categoryCandidate) throw new NotFoundException('Такой категории не существует.')

    let nameCandidate = await this.prisma.product.findFirst({
      where: {
        name
      }
    })

    if (nameCandidate) throw new ConflictException('Продукт с таким названием уже существует.')
    let product = await this.prisma.product.create({
      data: {
        name, price, categoryId: categoryCandidate.id, description
      }
    })

    try {
      const uploadedPhotos = await this.photoService.saveProductPhotos(product.id, images)
      const urls = uploadedPhotos.map((v) => v.url)
      product = await this.prisma.product.update({
        where: {
          id: product.id
        }, data: {
          images: urls
        },
        include: { sizes: true }
      })
      return product

    } catch (error) {
      await this.photoService.deleteProductPhotos(product.id);
      await this.remove(product.id);
      throw error;
    }
  }

  async update(id: string, updateProductDto: UpdateProductDto, images: Express.Multer.File[]) {
    const { category, name, price } = updateProductDto
    const candidate = await this.prisma.product.findUnique({
      where: {
        id
      }
    })
    if (!candidate) {
      throw new NotFoundException('Продукта с таким идентификатором не существует.')
    }

    if (images.length > 0) {
      await this.photoService.deleteProductPhotos(candidate.id)
      const uploadedPhotos = await this.photoService.saveProductPhotos(candidate.id, images)
      const urls = uploadedPhotos.map((v) => v.url)
      return await this.prisma.product.update({
        where: { id: candidate.id },
        data: {
          name,
          price,
          categoryId: category,
          images: urls
        },
        include: { sizes: true }
      });
    }

    const product = await this.prisma.product.update({
      where: { id: candidate.id },
      data: {
        name,
        price,
        categoryId: category,
      },
    });

    return product;
  }

  async remove(id: string) {
    const candidate = await this.prisma.product.findUnique({
      where: {
        id
      }
    })
    if (!candidate) {
      throw new NotFoundException('Продукта с таким идентификатором не существует.')
    }
    await this.photoService.deleteProductPhotos(candidate.id)

    return this.prisma.product.delete({
      where: { id }
    })
  }

  // Сделать потом

  findAll() {
    return `This action returns all product`;
  }

  async findById(id: string) {

    const candidate = await this.prisma.product.findUnique({ where: { id }, include: { sizes: { orderBy: { size: 'asc' } } } })
    if (!candidate) throw new NotFoundException('Продукта с таким идентификатором не существует.')

    return candidate
  }

  async findAllById(id: string, { limit, page }: PaginatedProductQuerry) {
    const skip = (page - 1) * limit
    const catCandidate = await this.categoryService.findById(id)
    if (!catCandidate) throw new NotFoundException('Категория с таким идентификатором не существует.')
    const products = await this.prisma.product.findMany({
      where: {
        categoryId: id,
        // sizes: {
        //   some: {}
        // }
      },
      skip,
      take: limit
    })

    const total = await this.prisma.product.count({ where: { categoryId: id } })

    return {
      data: products,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      }
    }
  }


}
