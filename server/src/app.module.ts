import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import { PaymentModule } from './payment/payment.module';
import { CartModule } from './cart/cart.module';
import { ProductModule } from './product/product.module';
import { SizeModule } from './size/size.module';
import { OrderModule } from './order/order.module';
import { CategoryModule } from './category/category.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { WebhookModule } from './webhook/webhook.module';

@Module({
  imports: [AuthModule, UserModule, PrismaModule, PaymentModule, CartModule, ProductModule, SizeModule, OrderModule, CategoryModule, WebhookModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads', // URL по которому будут доступны файлы
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
