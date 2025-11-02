import { FC } from "react"
import { useCartClean } from "../api/mutations"

interface ICartActionsProps {
    isDisabled: boolean,
    createOrder: () => void
}

export const CartActions: FC<ICartActionsProps> = ({ isDisabled, createOrder }) => {
    const cleanCart = useCartClean()
    return (
        <>
            <div className="cart-footer">
                <button disabled={isDisabled} className="clear-cart-btn" onClick={() => cleanCart.mutate()}>
                    ОЧИСТИТЬ КОРЗИНУ
                </button>
                <button disabled={isDisabled} className="place-order-btn" onClick={() => createOrder()}>
                    ОФОРМИТЬ ЗАКАЗ
                </button>
            </div>
        </>
    )
}
