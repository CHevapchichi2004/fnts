import { FC, useState } from "react";
import { SizeEnum } from "../../../shared/models/types/sizeEnum";
import { IProduct } from "../../../shared/models/types/product";

export const ProductInfo: FC<{ product: IProduct }> = ({ product }) => {
    const [size, selectedSize] = useState<SizeEnum>(SizeEnum.S)
    return (
        <div className="product-info">
            <h2 className="product-name">{product.name}</h2>
            <div className="product-price">{product.price.toLocaleString()} ₽</div>

            <button className="add-to-cart-btn" >
                В КОРЗИНУ
            </button>

            <div className="size-selection">
                <div className="size-label">Размер:</div>
                <div className="size-buttons">
                    {/* {product..map((size: any) => (
                                <button
                                    key={size}
                                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                                    onClick={() => setSelectedSize(size)}
                                >
                                    {size}
                                </button>
                            ))} */}
                </div>
            </div>

            <div className="product-description">
                {/* <p>{product.description}</p> */}
            </div>
        </div>
    )
}