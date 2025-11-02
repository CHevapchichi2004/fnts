import { useMutation, useQueryClient } from "@tanstack/react-query"
import { cartApi } from "./api"
import { SizeEnum } from "../../../shared/models/types/sizeEnum"
import { useToast } from "../../../shared/toast/useToast"
import { ICreatedOrder } from "../../../shared/models/types/order"


const useToastik = useToast()

export const useDeleteItemFromCart = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, size }: { id: string, size: SizeEnum }) => cartApi.removeItem(id, size),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
        },
        onError: (e) => {
            useToastik.showError(e.name)
        }
    })
}

export const useIncreaseItemInCartMutation = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, size }: { id: string, size: SizeEnum }) => cartApi.increaseItem(id, size),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
        },
        onError: (e) => {
            console.log(e)
            useToastik.showError(e.message)
        }
    })
}


export const useDecreaseItemInCart = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, size }: { id: string, size: SizeEnum }) => cartApi.decreaseItem(id, size),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
        },
        onError: (e) => {
            console.log(e)
            useToastik.showError(e.name)
        }
    })
}

export const useCartClean = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: () => cartApi.cleanCart(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
        },
        onError: (e) => {
            useToastik.showError(e.name)
        }
    })
}


export const createOrderMutation = () => {
    const client = useQueryClient()
    const toastik = useToast()
    return useMutation<ICreatedOrder>({
        mutationFn: () => cartApi.createOrderFromCart(),
        onError: (e) => {
            toastik.showError(e.message)
        },
        onSuccess: (data) => {
            client.invalidateQueries({ queryKey: ['client'] })
            window.location.replace(data.payment.confirmation.confirmation_url)
        }
    })
}

