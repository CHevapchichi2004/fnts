import { useDeleteItemFromCart, useDecreaseItemInCart, useIncreaseItemInCartMutation } from "../../api/mutations"

export const useCartItem = () => {

    return {
        remove: useDeleteItemFromCart(),
        decrease: useDecreaseItemInCart(),
        increase: useIncreaseItemInCartMutation()
    }
}