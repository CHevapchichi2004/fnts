import { useQuery } from "@tanstack/react-query"
import { axiosInstance } from "../client/axios-client"

export const useCart = () => {
    return useQuery({
        queryKey: ['cart'],
        queryFn: async () => await axiosInstance.get('cart').then(res => res.data)
    })
}