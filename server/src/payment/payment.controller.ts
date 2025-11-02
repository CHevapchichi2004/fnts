import { Body, Controller, Post, Req } from '@nestjs/common';
import { PaymentService } from './payment.service';


@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) { }

  @Post('create')
  createPayment() {
    return this.paymentService.createPayment(100, '1245125nl1l2k5')
  }
}