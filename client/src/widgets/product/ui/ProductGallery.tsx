import { FC, useState } from "react"

interface IProductGallery {
    images: string[],
    name: string
}

export const ProductGallery: FC<IProductGallery> = ({ images, name }) => {
    const [selectedImage, setSelectedImage] = useState<number>(0)
    return (
        <div className="product-gallery">
            <div className="main-image">
                <img src={'http://' + images[selectedImage]} alt={name} />
                <button className="gallery-arrow gallery-arrow-left">
                    <img src="/images/svg/weui_arrow-outlined.svg" alt="Предыдущее" />
                </button>
                <button className="gallery-arrow gallery-arrow-right">
                    <img src="/images/svg/weui_arrow-outlined.svg" alt="Следующее" style={{ transform: 'rotate(180deg)' }} />
                </button>
            </div>
            <div className="thumbnail-gallery">
                {images.map((image, index) => (
                    <button
                        key={index}
                        className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                        onClick={() => setSelectedImage(index)}
                    >
                        <img src={'http://' + image} alt={`Вариант ${index + 1}`} />
                    </button>
                ))}
            </div>
        </div>
    )
}