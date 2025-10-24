import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { hash } from 'argon2'
import { PrismaClient } from 'generated/prisma';
import { NotFoundError } from 'rxjs';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) { }
  async create({ email, password, username }: CreateUserDto) {
    return await this.prisma.user.create({
      data: {
        email,
        username,
        password,
        cart: {
          create: {}
        }
      },
      include: {
        cart: true
      }


    })
  }

  async getById(id: string) {
    return await this.prisma.user.findUnique({
      where: {
        id
      },
      include: {
        cart: {
          select: {
            id: true
          }
        }
      }
    })
  }

  async getByEmail(email: string) {
    return await this.prisma.user.findUnique({
      where: {
        email
      },

    })
  }
}
