import { GenderEnum } from "../../../../features/catalog/models/types/gender.enum";
import { SizeEnum } from "../../../../shared/models/types/sizeEnum";

export interface IProductSize {
    id: string;
    size: SizeEnum;
    quantity: number;
    productId: string;
    createdAt: string;
    updatedAt: string;
}


export interface IProduct {
    id: string;
    name: string;
    price: number;
    images: string[];
    sizes: IProductSize[];
    sex: GenderEnum;
    categoryId: string;
    createdAt: string;
    updatedAt: string;
}