// controllers/cart.controller.ts
import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Req,
  ParseUUIDPipe,
  Delete,
  Query,
  Patch,
  Put,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { sizeEnum } from 'generated/prisma';
import { Request } from 'express';
import { AddOrRemoveToCatdDto } from './dto/sizeDto.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) { }

  /**
   * Получить всю корзину с товарами
   * GET /cart
   */
  @Get()
  async getCart(@Req() req: Request) {
    return this.cartService.getCart(req)
  }

  // @Get(':id')
  // async getItem(@Req() req: Request, @Param('id') id: string) {
  //   return this.cartService.getCartItem(req, id)
  // }
  /**
   * Увеличить количество товара в корзине на 1
   * POST /cart/increase/:itemId
   * Body: { "size": "M" }
   */
  @Post('add/:itemId')
  async increaseItem(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() { size }: AddOrRemoveToCatdDto,
    @Req() req: Request
  ) {
    console.log(size)
    return this.cartService.addItem(req, itemId, size)
  }

  @Post('remove/:itemId')
  async decreaseItem(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() { size }: AddOrRemoveToCatdDto,
    @Req() req: Request
  ) {
    return this.cartService.removeItem(req, itemId, size)
  }

  @Put('clean')
  async clenCart(@Req() req: Request) {
    return this.cartService.cleanCart(req)
  }



  @Delete('delete/:itemId/item')
  async deleteItem(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() { size }: AddOrRemoveToCatdDto,
    @Req() req: Request
  ) {

    return this.cartService.deleteItem(req, itemId, size)
  }

  /**
   * Получить общую стоимость и информацию о корзине
   * GET /cart/total
   */
  // @Get('total')
  // async getCartTotal(@Req() req: Request) {
  //   const total = await this.cartService.getCartTotal(req);

  //   return {
  //     success: true,
  //     data: total,
  //   };
  // }
}