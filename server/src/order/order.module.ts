import { forwardRef, Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { CartModule } from 'src/cart/cart.module';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PaymentModule } from 'src/payment/payment.module';


@Module({
  controllers: [OrderController],
  providers: [OrderService],
  imports: [
    CartModule,
    PrismaModule,
    PaymentModule
  ],
  exports: [OrderService]
})
export class OrderModule { }