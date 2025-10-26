import React, { useState } from "react";
import { ProductGallery } from "../../../widgets/product/ui/ProductGallery";
import { Link } from "react-router";

interface Product {
    id: number;
    name: string;
    price: number;
    images: string[];
    sizes: string[];
    description: string;
}

interface RelatedProduct {
    id: number;
    name: string;
    image: string;
}

interface ProductPageProps {
    onBack?: () => void;
}

const ProductPage = ({ onBack }: ProductPageProps) => {
    const [selectedSize, setSelectedSize] = useState("S");

    const product: Product = {
        id: 1,
        name: "LOREM IPSUM DOLOR SIT AMET, CONSECTETUR",
        price: 10000,
        images: [
            "/images/Rectangle 4.png",
            "/images/Rectangle 28.png",
            "/images/Rectangle 29.png",
            "/images/Rectangle 4.png"
        ],
        sizes: ["S", "M", "L", "XL"],
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    };

    const relatedProducts: RelatedProduct[] = [
        { id: 1, name: "LOREM IPSUM DOLOR SIT AMET, CONSECTETUR", image: "/images/image_1.jpg" },
        { id: 2, name: "LOREM IPSUM DOLOR SIT AMET, CONSECTETUR", image: "/images/image_2.jpg" },
        { id: 3, name: "LOREM IPSUM DOLOR SIT AMET, CONSECTETUR", image: "/images/image_3.jpg" },
        { id: 4, name: "LOREM IPSUM DOLOR SIT AMET, CONSECTETUR", image: "/images/image_4.jpg" }
    ];

    return (
        <div className="product-page">




            <div className="product-main">

                <ProductGallery images={product.images} name={product.name} />

                <div className="product-info">
                    <h2 className="product-name">{product.name}</h2>
                    <div className="product-price">{product.price.toLocaleString()} ₽</div>

                    <button className="add-to-cart-btn" >
                        В КОРЗИНУ
                    </button>

                    <div className="size-selection">
                        <div className="size-label">Размер:</div>
                        <div className="size-buttons">
                            {product.sizes.map((size) => (
                                <button
                                    key={size}
                                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                                    onClick={() => setSelectedSize(size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="product-description">
                        <p>{product.description}</p>
                    </div>
                </div>
            </div>


            <div className="see-also-section">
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
            </div>
        </div>
    );
}

export default ProductPage;