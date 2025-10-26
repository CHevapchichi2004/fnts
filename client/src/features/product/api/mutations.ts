import { useMutation } from "@tanstack/react-query"
import { productApi } from "./api"
import { SizeEnum } from "../../../shared/models/types/sizeEnum"

export const useAddToCartMutation = () => {
    return useMutation({
        mutationKey: ['product', 'cart'],
        mutationFn: ({ id, size }: { id: string, size: SizeEnum }) => productApi.addProductToCart(id, size),
        onSuccess: (data) => console.log(data)
    })
}