import { IProduct } from "./product"
import { SizeEnum } from "./sizeEnum"

export interface ICart {
    items: CartItem[],
    total: number,
    itemsCount: number
}

export interface CartItem {
    id: string;
    productId: string;
    name: string;
    price: number;
    quantity: number;
    size: SizeEnum;
    product: IProduct;
}
