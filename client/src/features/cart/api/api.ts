import { axiosInstance } from "../../../shared/api/client/axios-client";
import { SizeEnum } from "../../../shared/models/types/sizeEnum";

export const cartApi = {
    decreaseItem: (id: string, size: SizeEnum) => axiosInstance.post(`cart/remove/${id}`, { size }),
    removeItem: (id: string, size: SizeEnum) => axiosInstance.delete(`cart/delete/${id}/item`, { data: { size } }),
    increaseItem: (id: string, size: SizeEnum) => axiosInstance.post(`cart/asdd/${id}`, { size }),
    cleanCart: () => axiosInstance.put('cart/clean')
}