import React, { useState } from "react";

enum SizeEnum {
  FOR_HIM = 'FOR_HIM',
  FOR_HER = 'FOR_HER',
}

interface Category {
  id: number;
  name: string;
  type: SizeEnum;
}

interface Product {
  id: number;
  name: string;
  image: string;
  price: string;
}

interface CatalogProps {
  setCurrentPage?: (page: string) => void;
}

function Catalog({ setCurrentPage }: CatalogProps) {
  const categories: Record<SizeEnum, Category[]> = {
    [SizeEnum.FOR_HIM]: [
      { id: 1, name: 'Мужские куртки', type: SizeEnum.FOR_HIM },
      { id: 2, name: 'Мужские куртки', type: SizeEnum.FOR_HIM },
      { id: 3, name: 'Мужские куртки', type: SizeEnum.FOR_HIM },
      { id: 4, name: 'Мужские куртки', type: SizeEnum.FOR_HIM },
      { id: 5, name: 'Мужские куртки', type: SizeEnum.FOR_HIM },
      { id: 6, name: 'Мужские куртки', type: SizeEnum.FOR_HIM },
    ],
    [SizeEnum.FOR_HER]: [
      { id: 9, name: 'Женские платья', type: SizeEnum.FOR_HER },
      { id: 10, name: 'Женские платья', type: SizeEnum.FOR_HER },
      { id: 11, name: 'Женские платья', type: SizeEnum.FOR_HER },
      { id: 12, name: 'Женские платья', type: SizeEnum.FOR_HER },
      { id: 13, name: 'Женские платья', type: SizeEnum.FOR_HER },
      { id: 14, name: 'Женские платья', type: SizeEnum.FOR_HER },
    ],
  };


  const menJackets: Product[] = [
    { id: 1, name: 'Куртка классическая', image: '/images/Rectangle_2.png', price: '15000₽' },
    { id: 2, name: 'Куртка спортивная', image: '/images/Rectangle_3.png', price: '18000₽' },
    { id: 3, name: 'Куртка джинсовая', image: '/images/Rectangle_5.png', price: '12000₽' },
    { id: 4, name: 'Куртка кожаная', image: '/images/Rectangle_4.png', price: '25000₽' },
    { id: 5, name: 'Куртка зимняя', image: '/images/Rectangle 2-1.png', price: '20000₽' },
    { id: 6, name: 'Куртка ветровка', image: '/images/Rectangle 3-1.png', price: '14000₽' },
    { id: 7, name: 'Куртка бомбер', image: '/images/Rectangle_4.png', price: '16000₽' },
    { id: 8, name: 'Куртка парка', image: '/images/Rectangle 4-1.png', price: '22000₽' },
    { id: 9, name: 'Куртка пилот', image: '/images/Rectangle 2-2.png', price: '19000₽' },
    { id: 10, name: 'Куртка кардиган', image: '/images/Rectangle 3-2.png', price: '13000₽' },
    { id: 11, name: 'Куртка худи', image: '/images/Rectangle 5-2.png', price: '11000₽' },
    { id: 12, name: 'Куртка толстовка', image: '/images/Rectangle 4-2.png', price: '15000₽' },
  ];

  const womenDresses: Product[] = [
    { id: 1, name: 'Платье вечернее', image: '/images/image_1.jpg', price: '18000₽' },
    { id: 2, name: 'Платье повседневное', image: '/images/image_2.jpg', price: '12000₽' },
    { id: 3, name: 'Платье летнее', image: '/images/image_3.jpg', price: '10000₽' },
    { id: 4, name: 'Платье деловое', image: '/images/image model.jpg', price: '15000₽' },
    { id: 5, name: 'Платье коктейльное', image: '/images/image_1.jpg', price: '16000₽' },
    { id: 6, name: 'Платье макси', image: '/images/image_2.jpg', price: '14000₽' },
    { id: 7, name: 'Платье мини', image: '/images/image_3.jpg', price: '11000₽' },
    { id: 8, name: 'Платье миди', image: '/images/image model.jpg', price: '13000₽' },
    { id: 9, name: 'Платье с принтом', image: '/images/image_1.jpg', price: '12000₽' },
    { id: 10, name: 'Платье однотонное', image: '/images/image_2.jpg', price: '10000₽' },
    { id: 11, name: 'Платье с вышивкой', image: '/images/image_3.jpg', price: '17000₽' },
    { id: 12, name: 'Платье кружевное', image: '/images/image model.jpg', price: '19000₽' },
  ];

  const [selectedSize, setSelectedSize] = useState<SizeEnum>(SizeEnum.FOR_HIM);
  const [selectedCategory, setSelectedCategory] = useState<Category>(categories[SizeEnum.FOR_HIM][0]);

  const handleSizeClick = (size: SizeEnum) => {
    setSelectedSize(size);
    setSelectedCategory(categories[size][0]);
  };

  const handleShowMore = () => {

    window.location.href = '/catalog';
  };

  const handleProductClick = () => {
    if (setCurrentPage) {
      setCurrentPage('product');
    }
  };


  const getCurrentProducts = () => {
    if (selectedCategory.name === 'Мужские куртки') {
      return menJackets;
    } else if (selectedCategory.name === 'Женские платья') {
      return womenDresses;
    }
    return [];
  };

  const currentProducts = getCurrentProducts();
  const displayedProducts = currentProducts.slice(0, 12); 

  return (
    <section className="catalog">
      <div className="catalog-header">
        <div className="catalog-title">
          <h1>CATALOG</h1>
        </div>
        
        <div className="size-switcher">
          <ul className="choise_windows">
            <li
              className={`choise_window ${selectedSize === SizeEnum.FOR_HIM ? 'selected' : ''}`}
              onClick={() => handleSizeClick(SizeEnum.FOR_HIM)}
            >
              FOR HIM
            </li>
            <li
              className={`choise_window ${selectedSize === SizeEnum.FOR_HER ? 'selected' : ''}`}
              onClick={() => handleSizeClick(SizeEnum.FOR_HER)}
            >
              FOR HER
            </li>
          </ul>
        </div>
      </div>


      <div className="categories-container">
        <div className="categories-grid">
          {categories[selectedSize].map((category) => (
            <div 
              key={category.id} 
              className={`category-card ${selectedCategory.id === category.id ? 'selected' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              <h3>{category.name}</h3>
            </div>
          ))}
        </div>
      </div>


      {selectedCategory && (
        <div className="products-container">
          <div className="products-grid">
            {displayedProducts.map((product) => (
              <div key={product.id} className="product-card" onClick={handleProductClick}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <p className="product-description">LOREM IPSUM DOLOR SIT AMET, CONSECTETUR</p>
                </div>
              </div>
            ))}
          </div>
          

          <div className="show-more-container">
            <button className="show-more-button" onClick={handleShowMore}>
              Больше товаров
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Catalog;