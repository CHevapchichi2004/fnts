import { useState } from "react";
import { CartEntity } from "../../../entities/cart/ui/CartEntity";

interface CartItem {
    id: number;
    name: string;
    image: string;
    size: 'S' | 'M' | 'L' | 'XL';
    quantity: number;
    price: number;
}

export const CartWidget = () => {

    const [cartItems, setCartItems] = useState<CartItem[]>([
        {
            id: 1,
            name: "LOREM IPSUM DOLOR SIT AMET, CONSECTETUR",
            image: "/images/Rectangle 5-1.png",
            size: "S",
            quantity: 1,
            price: 10000
        },
        {
            id: 2,
            name: "LOREM IPSUM DOLOR SIT AMET, CONSECTETUR",
            image: "/images/Rectangle 5-1.png",
            size: "S",
            quantity: 1,
            price: 10000
        }
    ]);






    return (
        <>
            <div className="cart-content">
                {cartItems.map((item) => (
                    <CartEntity item={item} />
                ))}
            </div>

            <div className="cart-footer">
                <button className="clear-cart-btn">
                    ОЧИСТИТЬ КОРЗИНУ
                </button>
                <button className="place-order-btn">
                    ОФОРМИТЬ ЗАКАЗ
                </button>
            </div>

        </>
    )
}