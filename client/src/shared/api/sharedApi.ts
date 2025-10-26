import { axiosInstance } from "./client/axios-client";

export const getCart = async () => await axiosInstance.get('cart').then(res => res.data)