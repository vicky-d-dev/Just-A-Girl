import Button from "../../shared/Button";
import "../../styles/sections/checkout/CheckoutConfirmation.css";

export default function CheckoutConfirmation({ orderInfo, onStartAnotherOrder }) {
  return (
    <section className="ck-page">
      <div className="ck-done">
        <p className="ck-tag">Order summary</p>
        <h1>Your checkout is complete.</h1>
        <p className="ck-done__text">
          Thanks, {orderInfo.name}. This was a demo bank transfer.
          No payment was taken and no order will be shipped.
        </p>

        <div className="ck-done__grid">
          <div className="ck-done__item">
            <span>Items</span>
            <strong>{orderInfo.itemCount}</strong>
          </div>
          <div className="ck-done__item">
            <span>Total</span>
            <strong>₦{orderInfo.total}</strong>
          </div>
          <div className="ck-done__item">
            <span>Delivery</span>
            <strong>
              {orderInfo.city}, {orderInfo.state}
            </strong>
          </div>
          <div className="ck-done__item">
            <span>Payment</span>
            <strong>Bank transfer (demo)</strong>
          </div>
        </div>

        <div className="ck-done__actions">
          <Button to="/shop" variant="primary">
            Continue Shopping
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={onStartAnotherOrder}
          >
            Start Another Order
          </Button>
        </div>
      </div>
    </section>
  );
}
