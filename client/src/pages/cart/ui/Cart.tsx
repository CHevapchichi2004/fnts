import { Link } from "react-router";
import { CartWidget } from "../../../widgets/cart/index";


export const Cart = () => {


  return (
    <div className="cart-page">
      <div className="cart-header">
        <div className="cart-header-content">
          <Link to='/'>← назад</Link>
          <h1 className="cart-title">КОРЗИНА</h1>
        </div>
      </div>

      <CartWidget />
    </div>
  );
}

