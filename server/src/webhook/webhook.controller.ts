import { Body, Controller, Post, Req } from '@nestjs/common';
import { WebhookService } from './webhook.service';
import { Request } from 'express';

@Controller('webhook')
export class WebhookController {
  constructor(private readonly webhookService: WebhookService,) { }

  @Post('notifications')
  webhook(@Body() webhookData: any, @Req() request: Request) {
    try {
      const clientIP = request.ip ||
        request.connection.remoteAddress ||
        request.socket.remoteAddress ||
        'unknown';
      // if (!this.paymentService.isValidYookassaIP(clientIP)) {
      //   console.log('fuckedf up')
      //   return { status: 'error', message: 'Unauthorized IP' };
      // }
      this.webhookService.handleWebhook(webhookData);

      return { status: 'success' };
    } catch (error) {
      throw error
    }
  }
}
