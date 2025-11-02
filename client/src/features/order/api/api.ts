import { axiosInstance } from "../../../shared/api/client/axios-client";

export const orderApi = {
    createOrder: () => axiosInstance.post('order').then(res => res.data)
}