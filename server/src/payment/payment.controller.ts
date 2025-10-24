import { Body, Controller, Post, Req } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { Request } from 'express';

@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) { }

  @Post('create')
  createPayment() {
    return this.paymentService.createPayment(100, '1245125nl1l2k5')
  }

  @Post('notifications')
  webhook(@Body() webhookData: any, @Req() request: Request) {
    console.log(webhookData)
    try {
      const clientIP = request.ip ||
        request.connection.remoteAddress ||
        request.socket.remoteAddress ||
        'unknown';
      // if (!this.paymentService.isValidYookassaIP(clientIP)) {
      //   console.log('fuckedf up')
      //   return { status: 'error', message: 'Unauthorized IP' };
      // }
      this.paymentService.handleWebhook(webhookData);

      return { status: 'success' };
    } catch (error) {
      throw error
    }
  }
}