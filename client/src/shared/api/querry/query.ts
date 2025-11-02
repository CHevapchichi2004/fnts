import { useQuery } from "@tanstack/react-query"
import { axiosInstance } from "../client/axios-client"
import { ICart } from "../../models/types/cart"
import { getCart } from "../sharedApi"

export const useCart = () => {
    return useQuery<ICart>({
        queryKey: ['cart'],
        queryFn: getCart
    })
}