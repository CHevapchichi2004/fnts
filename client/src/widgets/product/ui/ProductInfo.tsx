import { FC, useEffect, useState } from "react";
import { SizeEnum } from "../../../shared/models/types/sizeEnum";
import { IProduct } from "../../../shared/models/types/product";
import { useAddToCartMutation } from "../../../features/product/api/mutations";
import { useIsProductInCart } from '../../../features/product/model/checkProductInCart'

export const ProductInfo: FC<{ product: IProduct }> = ({ product }) => {
    const [selectedSize, setSelectedSize] = useState<SizeEnum>(SizeEnum.S)
    useEffect(() => {
        setSelectedSize(SizeEnum.S);
    }, [product.id]);
    const isProductInCart = useIsProductInCart(product.id, selectedSize)
    const addToCart = useAddToCartMutation()
    console.log(product)
    return (
        <div className="product-info">
            <h2 className="product-name">{product.name}</h2>
            <div className="product-price">{product.price.toLocaleString()} ₽</div>

            <button className="add-to-cart-btn" disabled={isProductInCart.inInCart} onClick={() => addToCart.mutate({ id: product.id, size: selectedSize })}>
                {isProductInCart.inInCart ? 'УЖЕ В КОРЗИНЕ' : "В КОРЗИНУ"}
            </button>

            <div className="size-selection">
                <div className="size-label">Размер:</div>
                <div className="size-buttons">
                    {product.sizes.map((item) => {
                        console.log(item.size, selectedSize)
                        return (
                            <button
                                key={item.id}
                                className={`size-btn ${selectedSize === item.size ? 'selected' : ''}`}
                                onClick={() => setSelectedSize(item.size)}
                            >
                                {item.size}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className="product-description">
                <p>{product.description}</p>
            </div>
        </div>
    )
}