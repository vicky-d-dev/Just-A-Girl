import React from "react";
import Button from "../../shared/Button";
import "../../styles/sections/checkout/CheckoutEmpty.css";

const CheckoutEmpty = () => {
  return (
    <section className="ck-page">
      <div className="ck-empty">
        <p className="ck-tag">Checkout</p>
        <h1>Your cart is empty.</h1>
        <p>
          There is nothing to check out yet. Add a few products first, then come
          back to complete your order.
        </p>
        <Button to="/shop" variant="primary">
          Continue Shopping
        </Button>
      </div>
    </section>
  );
};

export default CheckoutEmpty;
