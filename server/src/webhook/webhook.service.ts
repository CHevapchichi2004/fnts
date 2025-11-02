import { Injectable } from '@nestjs/common';
import { StatusEnum } from 'generated/prisma';
import { OrderService } from 'src/order/order.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class WebhookService {
    constructor(private readonly prisma: PrismaService, private readonly orderService: OrderService) { }
    async handleWebhook(data: any) {
        console.log('Сюды попали в вебхук')
        const { event, object: payment } = data;

        switch (payment.status) {
            case 'succeeded':
                await this.handleSucceededPayment(payment);

                break;
            case 'canceled':
                await this.handleCanceledPayment(payment);
                break;
            default:
                console.log(`Unhandled status: ${payment.status}`);
        }
    }

    async handleSucceededPayment(payment: any) {
        if (payment.metadata?.order_id) {
            console.log('successed webhook')
            await this.prisma.order.update({
                where: {
                    id: payment.metadata.order_id,
                },
                data: {
                    status: StatusEnum.PAID
                }
            })
        }
    }

    async handleCanceledPayment(payment: any) {
        console.log('cancel webhook')
        if (payment.metadata?.order_id) {
            await this.prisma.order.update({
                where: {
                    id: payment.metadata.order_id,
                },
                data: {
                    status: StatusEnum.CANCELED
                }
            })
            await this.orderService.returnReservedProducts(payment.metadata?.order_id)
        }
    }
}
