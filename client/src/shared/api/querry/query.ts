import { useQuery } from "@tanstack/react-query"
import { axiosInstance } from "../client/axios-client"
import { ICart } from "../../models/types/cart"

export const useCart = () => {
    return useQuery<ICart>({
        queryKey: ['cart'],
        queryFn: async () => await axiosInstance.get('cart').then(res => res.data)
    })
}