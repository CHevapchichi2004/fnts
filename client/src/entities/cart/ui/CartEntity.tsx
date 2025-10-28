import { FC } from "react"
import { IProduct } from "../../product/model/types/product"
import { UseMutationResult } from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { SizeEnum } from "../../../shared/models/types/sizeEnum";

interface IProps {
    item: {
        id: string,
        name: string,
        size: SizeEnum,
        quantity: number,
        price: number,
        image: string,
        product: IProduct
    },
    increase: UseMutationResult<AxiosResponse<any, any, {}>, Error, {
        id: string;
        size: SizeEnum;
    }, unknown>,
    decrease: UseMutationResult<AxiosResponse<any, any, {}>, Error, {
        id: string;
        size: SizeEnum;
    }, unknown>,
    remove: UseMutationResult<AxiosResponse<any, any, {}>, Error, {
        id: string;
        size: SizeEnum;
    }, unknown>
}

export const CartEntity: FC<IProps> = ({ item, decrease, increase, remove }) => {
    return (
        <div key={item.id} className="cart-item">
            <button
                className="remove-button"
                onClick={() => remove.mutate({ id: item.product.id, size: item.size })

                }
            >
                ×
            </button>

            <div className="item-image">
                <img src={'http://' + item.product.images[0]} alt={item.name} />
            </div>

            <div className="item-info">
                <p className="item-description">{item.name}</p>
                <div className="item-size">{item.size}</div>
            </div>

            <div className="quantity-selector">
                <button
                    className="quantity-btn"
                    onClick={() => decrease.mutate({ id: item.product.id, size: item.size })}
                >
                    <img src="/images/svg/weui_arrow-outlined.svg" alt="Уменьшить" />
                </button>
                <span className="quantity">{item.quantity}</span>
                <button
                    className="quantity-btn"
                    onClick={() => increase.mutate({ id: item.product.id, size: item.size })}
                >
                    <img src="/images/svg/weui_arrow-outlined.svg" alt="Увеличить" style={{ transform: 'rotate(180deg)' }} />
                </button>
            </div>

            <div className="item-price">
                {(item.price * item.quantity).toLocaleString()}
            </div>
        </div>
    )
}