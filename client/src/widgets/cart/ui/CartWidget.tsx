import { useEffect, useState } from "react";
import { CartEntity } from "../../../entities/cart/ui/CartEntity";
import { useCart } from "../../../shared/api/querry/query";
import { useCartItem } from "../../../features/cart/model/hook/useCartItem";
import { useCartClean } from "../../../features/cart/api/mutations";
// import Reactangle1 from '../../../shared/assets/images/'

interface CartItem {
    id: number;
    name: string;
    image: string;
    size: 'S' | 'M' | 'L' | 'XL';
    quantity: number;
    price: number;
}

export const CartWidget = () => {

    const methods = useCartItem()
    const cleanCart = useCartClean()

    // useEffect(() => console.log(error), [error])
    const { data, isPending, isError } = useCart()

    if (isPending) return <div>Загрузка</div>
    if (isError) return <div>Ошибка</div>

    return (
        <>
            <div className="cart-content">
                {data.items.map((item: any) => (
                    <CartEntity item={item} decrease={methods.decrease} increase={methods.increase} remove={methods.remove} />
                ))}
            </div>

            <div className="cart-footer">
                <button className="clear-cart-btn" onClick={() => cleanCart.mutate()}>
                    ОЧИСТИТЬ КОРЗИНУ
                </button>
                <button className="place-order-btn">
                    ОФОРМИТЬ ЗАКАЗ
                </button>
            </div>

        </>
    )
}