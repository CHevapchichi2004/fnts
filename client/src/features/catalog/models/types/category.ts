import { GenderEnum } from "./gender.enum";

export interface Category {
    id: string;
    name: string;
    sex: GenderEnum;
    createdAt: string;
    updatedAt: string;
}