import { useMutation, useQueryClient } from "@tanstack/react-query"
import { productApi } from "./api"
import { SizeEnum } from "../../../shared/models/types/sizeEnum"

export const useAddToCartMutation = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ['product', 'cart'],
        mutationFn: ({ id, size }: { id: string, size: SizeEnum }) => productApi.addProductToCart(id, size),
        onSuccess: (_, vars) => {
            queryClient.invalidateQueries({ queryKey: ['cart', vars.id, vars.size] })
        }
    })
}