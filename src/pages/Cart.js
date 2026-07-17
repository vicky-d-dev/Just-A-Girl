import React, { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faBagShopping,
  faShieldHeart,
  faTrashCan,
} from "@fortawesome/free-solid-svg-icons";
import { ProductContext } from "../products/ProductContext";
import Button from "../shared/Button/Button";
import "./Cart.css";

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
  const formatPrice = (value) => new Intl.NumberFormat("en-NG").format(value);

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
          <div className="cart-list">
            {cartItems.map((item) => {
              const itemSubtotal =
                Number(item.price.replace(/,/g, "")) * item.quantity;

              return (
                <article key={item.id} className="cart-item">
                  <div className="cart-item__media">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="cart-item__body">
                    <div className="cart-item__top">
                      <div>
                        <h2>{item.name}</h2>
                      </div>

                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <FontAwesomeIcon icon={faTrashCan} />
                      </button>
                    </div>

                    <div className="cart-item__bottom">
                      <div className="cart-item__price-block">
                        <p className="cart-item__price">₦{item.price}</p>
                        <p className="cart-item__subtotal">
                          Subtotal: ₦{formatPrice(itemSubtotal)}
                        </p>
                      </div>

                      <div className="cart-item__qty">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="cart-summary__rows">
              <div className="cart-summary__row">
                <span>Items</span>
                <span>{cartCount}</span>
              </div>
              <div className="cart-summary__row">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="cart-summary__row cart-summary__row--total">
                <span>Total</span>
                <span>₦{formattedTotal}</span>
              </div>
            </div>

            <div className="cart-summary__note">
              <FontAwesomeIcon icon={faShieldHeart} />
              <p>Secure checkout and smooth order processing for every purchase.</p>
            </div>

            <div className="cart-summary__actions">
              <Button to="/checkout" variant="primary">
                Proceed to Checkout
              </Button>
              <Button to="/shop" variant="secondary">
                <FontAwesomeIcon icon={faArrowLeft} />
                <span>Continue Shopping</span>
              </Button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Cart;
