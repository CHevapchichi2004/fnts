import { BadRequestException, Injectable } from '@nestjs/common';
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
      throw new BadRequestException('Nothing to order! Your cart is empty.')
    }
    await this.validateProductsAvailability(cart.items);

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

    await this.updateProductStock(cart.items);

    if (!req.session.user) {
      req.session.cart = { products: [] }
    } else {
      this.clearUserCart(req.session.user.id)
    }

    const payment = await this.payment.createPayment(cart.total, createdOrder.id)
    const order = await this.prisma.order.update({
      where: {
        id: createdOrder.id,
      },
      data: {
        paymentId: payment.id
      }
    })


    return {
      order,
      payment
    };

  }

  findAll() {

  }

  findOne(id: number) {
    return `This action returns a #${id} order`;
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

  private async updateProductStock(cartProducts: CartProduct[]) {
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
