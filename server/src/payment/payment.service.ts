import { Injectable } from '@nestjs/common';
import { StatusEnum } from 'generated/prisma';
import IPCIDR from 'ip-cidr';
import { ConfirmationEnum, CurrencyEnum, PaymentCreateRequest, PaymentMethodsEnum, YookassaService } from 'nestjs-yookassa';
import { PrismaService } from 'src/prisma/prisma.service';




@Injectable()
export class PaymentService {
    constructor(private readonly yookassa: YookassaService, private readonly prisma: PrismaService) { }

    async createPayment(value: number, orderId: string) {
        const paymentData: PaymentCreateRequest = {
            amount: {
                value: value,
                currency: CurrencyEnum.RUB
            },
            description: '',
            // payment_method_data: {
            //     type: PaymentMethodsEnum.bank_card
            // },
            capture: true,
            confirmation: {
                type: ConfirmationEnum.redirect,
                return_url: 'https://rt.pornhub.org/'
            },
            metadata: {
                order_id: orderId,
            },
        }

        const newPayment = await this.yookassa.createPayment(paymentData);

        return newPayment
    }

    async handleWebhook(data: any) {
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
        if (payment.metadata?.order_id) {
            await this.prisma.order.update({
                where: {
                    id: payment.metadata.order_id,
                },
                data: {
                    status: StatusEnum.CANCELED
                }
            })
        }
    }

    isValidYookassaIP(ip: string): boolean {
        // Упрощенная проверка без библиотек
        const yookassaRanges = [
            '185.71.76.',
            '185.71.77.',
            '77.75.153.',
            '77.75.154.',
            '77.75.156.11',
            '77.75.156.35',
            '2a02:5180:'
        ];

        return yookassaRanges.some(range => ip.startsWith(range));
    }
}

