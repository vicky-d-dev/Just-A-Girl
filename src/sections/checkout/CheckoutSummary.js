import { useState } from "react";
import Button from "../../shared/Button";
import "../../styles/sections/checkout/CheckoutSummary.css";

const previewLimit = 2;

const CheckoutSummary = ({ cartItems, subtotal, shipping, total }) => {
  const [expanded, setExpanded] = useState(false);
  const visibleItems = expanded ? cartItems : cartItems.slice(0, previewLimit);

  return (
    <aside className="ck-summary">
      <div className="ck-card ck-card--sticky">
        <div className="ck-head">
          <p className="ck-head__tag">Summary</p>
          <h2>Your order</h2>
        </div>

        <div className="ck-items" id="checkout-items">
          {visibleItems.map((item) => (
            <article key={item.id} className="ck-item">
              <img src={item.image} alt={item.name} />
              <div className="ck-item__copy">
                <h3>{item.name}</h3>
                <p>
                  Qty {item.quantity} · ₦{item.price}
                </p>
              </div>
            </article>
          ))}
        </div>

        {cartItems.length > previewLimit && (
          <button
            type="button"
            className="items-toggle"
            aria-controls="checkout-items"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show fewer items" : "View all items"}
          </button>
        )}

        <div className="ck-totals">
          <div className="ck-row">
            <span>Subtotal</span>
            <strong>₦{subtotal}</strong>
          </div>
          <div className="ck-row">
            <span>Shipping</span>
            <strong>₦{shipping}</strong>
          </div>
          <div className="ck-row ck-row--total">
            <span>Total</span>
            <strong>₦{total}</strong>
          </div>
        </div>

        <p className="ck-note">
          Delivery fee is currently a flat rate and can be adjusted when order
          confirmation is final.
        </p>

        <Button type="submit" variant="primary" full>
          Place Order
        </Button>
      </div>
    </aside>
  );
};

export default CheckoutSummary;
