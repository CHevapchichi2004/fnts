import { Module } from '@nestjs/common';
import { WebhookService } from './webhook.service';
import { WebhookController } from './webhook.controller';
import { OrderModule } from 'src/order/order.module';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  controllers: [WebhookController],
  providers: [WebhookService],
  imports: [OrderModule, PrismaModule]
})
export class WebhookModule { }
