import React, { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBagShopping } from "@fortawesome/free-solid-svg-icons";
import CartItems from "../sections/cart/CartItems";
import CartSummary from "../sections/cart/CartSummary";
import { ProductContext } from "../products/ProductContext";
import Button from "../shared/Button";
import "../styles/pages/Cart.css";

const Cart = () => {
  const {
    cartItems,
    cartCount,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useContext(ProductContext);

  const cartTotal = cartItems.reduce((total, item) => {
    const numericPrice = Number(item.price.replace(/,/g, ""));
    return total + numericPrice * item.quantity;
  }, 0);

  const formattedTotal = new Intl.NumberFormat("en-NG").format(cartTotal);

  return (
    <section className="cart-page">
      <div className="cart-hero">
        <div className="cart-hero__copy">
          <p className="cart-hero__text">
            Review your picks, adjust quantities, and move to checkout when
            everything feels right.
          </p>
        </div>

        <div className="cart-hero__meta">
          <div className="cart-hero__pill">
            <FontAwesomeIcon icon={faBagShopping} />
            <span>{cartCount} item{cartCount === 1 ? "" : "s"}</span>
          </div>
          {cartItems.length > 0 && (
            <button type="button" className="cart-hero__clear" onClick={clearCart}>
              Clear Cart
            </button>
          )}
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty__icon">
            <FontAwesomeIcon icon={faBagShopping} />
          </div>
          <h2>Your cart is empty.</h2>
          <p>
            You have not added anything yet. Start exploring and add the pieces
            you want to come back to.
          </p>
          <Button to="/shop" variant="primary">
            Start Shopping
          </Button>
        </div>
      ) : (
        <div className="cart-layout">
          <CartItems
            cartItems={cartItems}
            updateCartQuantity={updateCartQuantity}
            removeFromCart={removeFromCart}
          />
          <CartSummary cartCount={cartCount} formattedTotal={formattedTotal} />
        </div>
      )}
    </section>
  );
};

export default Cart;
