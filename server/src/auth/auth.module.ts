import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { CartModule } from 'src/cart/cart.module';

@Module({
  controllers: [AuthController],
  providers: [AuthService],
  imports: [UserModule, CartModule]
})
export class AuthModule { }
