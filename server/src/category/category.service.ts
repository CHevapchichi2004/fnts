import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CategoryCreateDto } from './dto/category.dto';
import { SexEnum } from 'generated/prisma';

@Injectable()
export class CategoryService {
    constructor(private readonly prisma: PrismaService) { }


    async findById(id: string) {
        return await this.prisma.category.findUnique({
            where: {
                id
            }
        })
    }

    async findBySex(sex: SexEnum) {
        console.log(sex)
        const candidate = await this.prisma.category.findMany({
            where: {
                OR: [
                    { sex },
                    { sex: SexEnum.UNI }
                ]
            }
        })
        if (!candidate) {
            throw new NotFoundException('No categories with thhis sex.')
        }

        return candidate
    }

    async create(dto: CategoryCreateDto) {
        const candidate = await this.prisma.category.findUnique({
            where: {
                name: dto.name
            }
        })

        if (candidate) throw new ConflictException("Category with this name exists.")

        return await this.prisma.category.create({
            data: {
                ...dto
            }
        })
    }
}
