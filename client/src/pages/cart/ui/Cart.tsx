import React, { useState } from "react";
import { Link } from "react-router";
import { CartWidget } from "../../../widgets/cart/ui/CartWidget";

export const Cart = () => {


  return (
    <div className="cart-page">
      <div className="cart-header">
        <div className="cart-header-content">
          <Link to='/'>← назад</Link>
          <h1 className="cart-title">КОРЗИНА</h1>
          <div className="header-spacer"></div>
        </div>
        <div className="header-line"></div>
      </div>

      <CartWidget />
    </div>
  );
}

