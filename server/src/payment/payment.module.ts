import { forwardRef, Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { YookassaModule } from 'nestjs-yookassa';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaModule } from 'src/prisma/prisma.module';
import { OrderModule } from 'src/order/order.module';
import { OrderService } from 'src/order/order.service';

@Module({
  controllers: [PaymentController],
  providers: [PaymentService],
  imports: [
    ConfigModule.forRoot(),
    YookassaModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        shopId: config.getOrThrow<string>("YOOKASSA_SHOP_ID"),
        apiKey: config.getOrThrow<string>("YOOKASSA_SECRET_KEY"),
      }),
    }),
    PrismaModule,
  ],
  exports: [PaymentService]
})
export class PaymentModule { }