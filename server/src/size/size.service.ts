import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateSizeDto } from './dto/update-size.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateSizesDto, SizeQuantityDto } from './dto/sizes.dto';

@Injectable()
export class SizeService {
  constructor(private readonly prisma: PrismaService) { }

  findAll() {
    return `This action returns all size`;
  }

  findOne(id: number) {
    return `This action returns a #${id} size`;
  }

  update(id: number, updateSizeDto: UpdateSizeDto) {
    return `This action updates a #${id} size`;
  }

  remove(id: number) {
    return `This action removes a #${id} size`;
  }

  async create(productId: string, dto: CreateSizesDto) {
    const product = await this.prisma.product.findUnique({
      where: {
        id: productId
      }
    })

    if (!product) throw new NotFoundException('Product with same id dont exist.')

    return await this.prisma.$transaction(async (prisma) => {
      // Удаляем все текущие размеры продукта
      await prisma.productSize.deleteMany({
        where: { productId }
      });

      // Создаем новые размеры
      if (dto.sizes.length > 0) {
        await prisma.productSize.createMany({
          data: dto.sizes.map(size => ({
            size: size.size,
            quantity: size.quantity,
            productId: productId
          }))
        });
      }

      // Возвращаем обновленные размеры
      return await prisma.productSize.findMany({
        where: { productId },
        orderBy: { size: 'asc' }
      });
    });
  }
}
