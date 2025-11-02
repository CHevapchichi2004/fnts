import { useMutation, useQueryClient } from "@tanstack/react-query"
import { orderApi } from "./api"
import { useToast } from "../../../shared/toast/useToast"
import { ICreatedOrder } from "../model/order"

export const createOrderMutation = () => {
    const client = useQueryClient()
    const toastik = useToast()
    return useMutation<ICreatedOrder>({
        mutationFn: () => orderApi.createOrder(),
        onError: (e) => {
            toastik.showError(e.message)
        },
        onSuccess: (data) => {
            client.invalidateQueries({ queryKey: ['client'] })
            window.location.replace(data.payment.confirmation.confirmation_url)
        }
    })
}