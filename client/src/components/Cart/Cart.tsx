import React, { useState } from "react";

interface CartItem {
  id: number;
  name: string;
  image: string;
  size: string;
  quantity: number;
  price: number;
}

interface CartProps {
  onBack?: () => void;
}

function Cart({ onBack }: CartProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "LOREM IPSUM DOLOR SIT AMET, CONSECTETUR",
      image: "/images/Rectangle 5-1.png",
      size: "S",
      quantity: 1,
      price: 10000
    },
    {
      id: 2,
      name: "LOREM IPSUM DOLOR SIT AMET, CONSECTETUR",
      image: "/images/Rectangle 5-1.png",
      size: "S",
      quantity: 1,
      price: 10000
    }
  ]);

  const handleRemoveItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleQuantityChange = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div className="cart-page">
      <div className="cart-header">
        <div className="cart-header-content">
          <button className="back-link" onClick={onBack}>← назад</button>
          <h1 className="cart-title">КОРЗИНА</h1>
          <div className="header-spacer"></div>
        </div>
        <div className="header-line"></div>
      </div>

      <div className="cart-content">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <button 
              className="remove-button"
              onClick={() => handleRemoveItem(item.id)}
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
                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
              >
                <img src="/images/svg/weui_arrow-outlined.svg" alt="Уменьшить" />
              </button>
              <span className="quantity">{item.quantity}</span>
              <button 
                className="quantity-btn"
                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
              >
                <img src="/images/svg/weui_arrow-outlined.svg" alt="Увеличить" style={{transform: 'rotate(180deg)'}} />
              </button>
            </div>
            
            <div className="item-price">
              {item.price.toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      <div className="cart-footer">
        <button className="clear-cart-btn" onClick={handleClearCart}>
          ОЧИСТИТЬ КОРЗИНУ
        </button>
        <button className="place-order-btn">
          ОФОРМИТЬ ЗАКАЗ
        </button>
      </div>
    </div>
  );
}

export default Cart;
