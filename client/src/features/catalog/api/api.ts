import { axiosInstance } from "../../../shared/api/client/axios-client";
import { PaginatedApiResponse } from "../../../shared/models/types/paginatedApiResponse";

import { GenderEnum } from "../models/types/gender.enum";
import { ICartProduct } from "../../../entities/catalog/model/type/CartProduct";
import { Category } from "../models/types/category";

export const CatalogApi = {
    getCategories: async (gender: GenderEnum): Promise<Category[]> => {
        return await axiosInstance.get(`category/${gender}`,)
            .then(response => response.data);
    },
    getProducts: async (categoryId: string, page: number, limit: number): Promise<PaginatedApiResponse<ICartProduct>> => {
        return await axiosInstance.get(`product/category/${categoryId}/pag`, {
            params: {
                page, limit
            }, headers: {
                'Content-Type': 'Application/json'
            }
        })
            .then(response => response.data);
    },
}