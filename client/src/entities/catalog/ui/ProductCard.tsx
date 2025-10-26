import { FC } from "react"
import { Link } from "react-router"
import { ICartProduct } from "../../catalog/model/type/CartProduct"

export const ProductCard: FC<{ product: ICartProduct }> = ({ product }) => {
    return (
        <Link to={`../product/${product.id}`}>
            <div key={product.id} className="product-card">
                <div className="product-image">
                    <img src={'http://' + product.images[0]} alt={product.name} />
                </div>
                <div className="product-info">
                    <p className="product-description">{product.name}</p>
                </div>
            </div>
        </Link>
    )
}