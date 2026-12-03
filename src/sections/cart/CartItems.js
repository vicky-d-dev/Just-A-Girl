import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";
import "../../styles/sections/cart/CartItems.css";

const formatPrice = (value) => new Intl.NumberFormat("en-NG").format(value);

export default function CartItems({ cartItems, updateCartQuantity, removeFromCart }) {
  return (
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
  );
}
