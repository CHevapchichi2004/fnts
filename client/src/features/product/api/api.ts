import { axiosInstance } from "../../../shared/api/client/axios-client";
import { IProduct } from "../../../entities/product/model/types/product";
import { SizeEnum } from "../../../shared/models/types/sizeEnum";

export const productApi = {
    getProduct: async (id: string): Promise<IProduct> => await axiosInstance.get(`product/${id}`).then(res => res.data),

    addProductToCart: async (id: string, size: SizeEnum) => await axiosInstance.post(`cart/add/${id}`, { size })
}