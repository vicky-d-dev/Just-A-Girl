import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faShieldHeart } from "@fortawesome/free-solid-svg-icons";
import Button from "../../shared/Button";
import "../../styles/sections/cart/CartSummary.css";

export default function CartSummary({ cartCount, formattedTotal }) {
  return (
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
  );
}
