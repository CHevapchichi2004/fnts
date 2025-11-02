import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { CartService } from 'src/cart/cart.service';
import { Request } from 'express';
import { PrismaService } from 'src/prisma/prisma.service';
import { sizeEnum, StatusEnum } from 'generated/prisma';
import { PaymentService } from 'src/payment/payment.service';

interface CartProduct {
  id: string;
  quantity: number;
  price: number;
  size: sizeEnum;
  product?: {
    id: string,
    name: string
  }
}

interface CreateOrderData {
  userId?: string;
  cartProducts: CartProduct[];
}

@Injectable()
export class OrderService {
  constructor(private readonly prisma: PrismaService, private readonly cartService: CartService, private readonly payment: PaymentService) { }


  async create(req: Request) {
    const cart = await this.cartService.getCart(req)
    if (cart.items.length < 1) {
      throw new BadRequestException('Ваша корзина пуста!')
    }
    await this.validateProductsAvailability(cart.items);

    await this.reserveProductStock(cart.items);

    const createdOrder = await this.prisma.order.create({
      data: {
        status: StatusEnum.CREATED,
        userId: req.session.user?.id || null,
        products: {
          create: cart.items.map(v => ({
            productId: v.productId,
            size: v.size,
            quantity: v.quantity,
            price: v.price
          }))
        }
      },
      include: {
        products: true
      }
    })

    try {

      const payment = await this.payment.createPayment(cart.total, createdOrder.id)
      const order = await this.prisma.order.update({
        where: {
          id: createdOrder.id,
        },
        data: {
          paymentId: payment.id
        }
      })

      if (!req.session.user) {
        req.session.cart = { products: [] }
      } else {
        this.clearUserCart(req.session.user.id)
      }


      return {
        order,
        payment
      };
    } catch (error) {
      this.returnReservedProducts(createdOrder.id)
      throw error
    }

  }

  findAll() {

  }

  async findOne(id: string) {
    const candidate = await this.prisma.order.findUnique({
      where: {
        id
      },
      include: {
        products: {
          include: {
            product: {
              include: {
                sizes: true
              }
            }
          }
        }
      }
    })

    if (!candidate) throw new NotFoundException('Товара с таким индетификатором не существует!')

    return candidate
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return `This action updates a #${id} order`;
  }

  remove(id: number) {
    return `This action removes a #${id} order`;
  }

  private async validateProductsAvailability(cartProducts: CartProduct[]) {
    for (const cartProduct of cartProducts) {
      const productSize = await this.prisma.productSize.findFirst({
        where: {
          productId: cartProduct.product?.id,
          size: cartProduct.size,
        },
      });

      if (!productSize) {
        throw new Error(`Товар с ID ${cartProduct.id} и размером ${cartProduct.size} не найден`);
      }

      if (productSize.quantity < cartProduct.quantity) {
        throw new Error(`Недостаточно товара ${cartProduct.id} размера ${cartProduct.size}. Доступно: ${productSize.quantity}, запрошено: ${cartProduct.quantity}`);
      }
      if (productSize.quantity === cartProduct.quantity) {
        await this.prisma.productSize.delete({
          where: {
            id: productSize.id
          }
        })
      }
    }
  }

  private async reserveProductStock(cartProducts: CartProduct[]) {
    for (const cartProduct of cartProducts) {
      await this.prisma.productSize.updateMany({
        where: {
          productId: cartProduct.id,
          size: cartProduct.size,
        },
        data: {
          quantity: {
            decrement: cartProduct.quantity,
          },
        },
      });
    }
  }

  async returnReservedProducts(orderId: string) {
    const order = await this.findOne(orderId);
    for (const item of order.products) {
      const candidate = await this.prisma.productSize.findUnique({
        where: {
          productId_size: {
            productId: item.productId,
            size: item.size,
          }
        }
      });

      if (!candidate) {
        await this.prisma.productSize.create({
          data: {
            size: item.size,
            quantity: item.quantity,
            productId: item.productId,
          },
        });
      } else {
        await this.prisma.productSize.update({
          where: {
            productId_size: {
              productId: item.productId,
              size: item.size,
            }
          },
          data: {
            quantity: {
              increment: item.quantity
            }
          }
        });
      }
    }
  }

  private async clearUserCart(userId: string) {
    await this.prisma.cart.update({
      where: { userId },
      data: {
        product: {
          deleteMany: {},
        },
      },
    });
  }
}
