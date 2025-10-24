import React, { useEffect, useState } from 'react';

enum SizeEnum {
  S = 'S', 
  M = 'M', 
  L = 'L', 
  XL = 'XL'
}

function Model() {
  const [selectedSize, setSelectedSize] = useState<SizeEnum>();

  const smth = typeof SizeEnum
  useEffect(()=> {
    console.log(smth)
  })

  const handleSizeClick = (size: SizeEnum) => {
    setSelectedSize(size);
  };

  const handleAddToCart = () => {
    if (selectedSize) {
      alert(`Товар размера ${selectedSize} добавлен в корзину!`);
    } else {
      alert('Пожалуйста, выберите размер!');
    }
  };

  return (
    <section className="model">
      <div className="name">
        <h1>NAME</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </div>
      <div className="image_model">
        <img src="/images/svg/image model.svg" alt="Модель" />
      </div>
      <div className="size">
        <ul className="size_windows">
          <li
              className={`size_window ${selectedSize === 'S' ? 'selected' : ''}`}
              onClick={() => handleSizeClick(SizeEnum.S)}
            >S</li>
            <li
              className={`size_window ${selectedSize === 'M' ? 'selected' : ''}`}
              onClick={() => handleSizeClick(SizeEnum.M)}
            >M</li>
            <li
              className={`size_window ${selectedSize === 'L' ? 'selected' : ''}`}
              onClick={() => handleSizeClick(SizeEnum.L)}
            >L</li>
            <li
              className={`size_window ${selectedSize === 'XL' ? 'selected' : ''}`}
              onClick={() => handleSizeClick(SizeEnum.XL)}
            >XL</li>
        </ul>
        <div className="basket_size_buttom" onClick={handleAddToCart}>
          В КОРЗИНУ
        </div>
      </div>
    </section>
  );
}

export default Model; 