import { useMutation, useQueryClient } from "@tanstack/react-query"
import { productApi } from "./api"
import { SizeEnum } from "../../../shared/models/types/sizeEnum"
import { useToast } from "../../../shared/toast/useToast"

export const useAddToCartMutation = () => {
    const useToastik = useToast()
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ['product', 'cart'],
        mutationFn: ({ id, size }: { id: string, size: SizeEnum }) => productApi.addProductToCart(id, size),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
            useToastik.showSuccess('Товар добавлен в корзину!')
        }
    })
}