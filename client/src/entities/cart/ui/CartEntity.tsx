import { FC } from "react"

interface props {
    item: {
        id: number,
        name: string,
        size: 'S' | 'M' | 'L' | 'XL',
        quantity: number,
        price: number,
        image: string
    }
}

export const CartEntity: FC<props> = ({ item }) => {
    return (
        <div key={item.id} className="cart-item">
            <button
                className="remove-button"
            >
                ×
            </button>

            <div className="item-image">
                <img src={item.image} alt={item.name} />
            </div>

            <div className="item-info">
                <p className="item-description">{item.name}</p>
                <div className="item-size">{item.size}</div>
            </div>

            <div className="quantity-selector">
                <button
                    className="quantity-btn"
                >
                    <img src="/images/svg/weui_arrow-outlined.svg" alt="Уменьшить" />
                </button>
                <span className="quantity">{item.quantity}</span>
                <button
                    className="quantity-btn"
                >
                    <img src="/images/svg/weui_arrow-outlined.svg" alt="Увеличить" style={{ transform: 'rotate(180deg)' }} />
                </button>
            </div>

            <div className="item-price">
                {item.price.toLocaleString()}
            </div>
        </div>
    )
}