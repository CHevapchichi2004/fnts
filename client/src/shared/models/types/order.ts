import { IProduct } from "../../../shared/models/types/product"
import { SizeEnum } from "../../../shared/models/types/sizeEnum"

export interface ICreatedOrder {
    order: IOrder
    payment: IPayment
}

interface IOrder {
    id: string
    products: IProductOnOrder[]
    userId: string
    paymentId: string
    status: StatusEnum,

    createdAt: Date,
    updatedAt: Date
}

interface IPayment {
    amount: {
        currency: string,
        value: string
    },
    confirmation: {
        type: string
        confirmation_url: string
    },
    status: StatusEnum
}

export interface IProductOnOrder {
    id: string


    product: IProduct
    productId: string

    order: IOrder
    orderId: string


    size: SizeEnum
    quantity: number
    price: number

    assignedAt: Date
}

enum StatusEnum {
    PAID,
    CANCELED,
    CREATED
}