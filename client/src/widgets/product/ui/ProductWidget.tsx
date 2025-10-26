import { useParams } from "react-router";
import { useProduct } from "../../../features/product/api/query";
import { ProductGallery } from "../../../widgets/product/ui/ProductGallery";
import { ProductInfo } from "../../../widgets/product/ui/ProductInfo";

export const ProductWidget = () => {
    const params = useParams()
    const { isPending, isError, data } = useProduct(params.id!)

    if (!params.id) return <div className="product-page">is pizda</div>

    if (isPending) return <div className="product-page">waiting...</div>

    if (isError) return <div className="product-page">is pizda</div>

    return (
        <div className="product-page">
            <div className="product-main">
                <ProductGallery images={data.images} name={data.name} />
                <ProductInfo product={data} />
            </div>


            {/* <div className="see-also-section">
                <h3 className="see-also-title">СМОТРИТЕ ТАКЖЕ</h3>
                <div className="related-products">
                    {relatedProducts.map((relatedProduct) => (
                        <div key={relatedProduct.id} className="related-product-card">
                            <div className="related-product-image">
                                <img src={relatedProduct.image} alt={relatedProduct.name} />
                            </div>
                            <div className="related-product-name">{relatedProduct.name}</div>
                        </div>
                    ))}
                </div>
                <button className="more-products-btn" >
                    БОЛЬШЕ ТОВАРОВ
                </button>
            </div> */}
        </div>
    );
}
