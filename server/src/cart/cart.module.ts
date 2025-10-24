import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { UserModule } from 'src/user/user.module';
import { ProductModule } from 'src/product/product.module';

@Module({
  controllers: [CartController],
  providers: [CartService],
  imports: [PrismaModule, UserModule, ProductModule],
  exports: [CartService]
})
export class CartModule { }
