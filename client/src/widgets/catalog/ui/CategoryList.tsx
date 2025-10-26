import { FC } from "react"
import { ICartProduct } from "../../../entities/catalog/model/type/CartProduct"
import { ProductCard } from "../../../entities/catalog/ui/ProductCard"

export const CategoryList: FC<{ products: ICartProduct[], productsInfo: { isPending: boolean, isError: boolean } }> = ({ products, productsInfo }) => {
    if (productsInfo.isPending) return <div>Загрузка продуктов...</div>
    if (productsInfo.isError) return <div>Ошибка продуктов</div>
    if (products.length === 0) return <div>Продуктов данной категории пока что не существует!</div>
    return (


        <div className="products-container">
            <div className="products-grid">
                {products.map((data) => (
                    <ProductCard product={data} />
                ))

                }
            </div>
        </div>
    )
}