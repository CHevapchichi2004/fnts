import { CartEntity } from "../../../entities/cart/ui/CartEntity";
import { useCart } from "../../../shared/api/querry/query";
import { useCartItem } from "../../../features/cart/model/hook/useCartItem";
import { CartActions } from "../../../features/cart/ui/CartActions";
import { createOrderMutation } from "../../../features/cart/api/mutations";

export const CartWidget = () => {

    const methods = useCartItem()
    const createOrder = createOrderMutation()
    const { data, isPending, isError } = useCart()

    if (isPending) return (<><div className="cart-content"><div className="empty">Загрузка...</div></div><CartActions isDisabled={true} createOrder={createOrder.mutate} /></>)
    if (isError) return (<><div className="cart-content"><div className="empty">Ошибка: Не удалось получить корзину. Попробуйте позже!</div></div><CartActions isDisabled={true} createOrder={createOrder.mutate} /></>)

    return (
        <>
            <div className="cart-content">
                {data.items.length !== 0 ? data.items.map((item) => (
                    <CartEntity item={item} decrease={methods.decrease} increase={methods.increase} remove={methods.remove} />
                )) : <div className="empty">Ваша корзина пуста </div>}
            </div>

            <CartActions isDisabled={!(data.items.length !== 0) || isPending || isError} createOrder={createOrder.mutate} />

        </>
    )
}