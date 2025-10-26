import { GenderEnum } from "../../../features/catalog/models/types/gender.enum";

export interface IProduct {
    id: string;
    categoryId: string;
    name: string;
    price: number;
    sex: GenderEnum;
    images: string[];
    createdAt: string;
    updatedAt: string;
}