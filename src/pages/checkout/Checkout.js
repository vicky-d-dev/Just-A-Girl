import React, { useContext, useMemo, useState } from "react";
import { ProductContext } from "../../products/ProductContext";
import CheckoutForm from "./CheckoutForm";
import CheckoutSummary from "./CheckoutSummary";
import CheckoutEmpty from "./CheckoutEmpty";
import Button from "../../shared/Button/Button";
import "./Checkout.css";

const SHIPPING_FEE = 3500;

const formatPrice = (value) => new Intl.NumberFormat("en-NG").format(value);

const states = [
  "Abia",
  "Abuja",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Cross River",
  "Delta",
  "Edo",
  "Ekiti",
  "Enugu",
  "Imo",
  "Kaduna",
  "Kano",
  "Lagos",
  "Ogun",
  "Ondo",
  "Oyo",
  "Rivers",
];

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  state: "",
  city: "",
  note: "",
  payment: "",
};

const Checkout = () => {
  const { cartItems, cartCount, clearCart } = useContext(ProductContext);
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [orderInfo, setOrderInfo] = useState(null);

  const subtotal = useMemo(
    () =>
      cartItems.reduce((total, item) => {
        const numericPrice = Number(item.price.replace(/,/g, ""));
        return total + numericPrice * item.quantity;
      }, 0),
    [cartItems]
  );

  const shipping = cartItems.length > 0 ? SHIPPING_FEE : 0;
  const total = subtotal + shipping;

  const handleChange = (name, value) => {
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!cartItems.length || !event.currentTarget.reportValidity() || form.payment !== "bank-transfer") {
      return;
    }

    setOrderInfo({
      name: `${form.firstName} ${form.lastName}`.trim(),
      state: form.state,
      city: form.city,
      itemCount: cartCount,
      total: formatPrice(total),
    });
    setSubmitted(true);
    clearCart();
    setForm(initialForm);
  };

  if (submitted && orderInfo) {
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
              onClick={() => {
                setSubmitted(false);
                setOrderInfo(null);
              }}
            >
              Start Another Order
            </Button>
          </div>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return <CheckoutEmpty />;
  }

  return (
    <section className="ck-page">
      <div className="ck-hero">
        <div className="ck-hero__copy">
          <h1>Almost there. Let&apos;s get your order ready.</h1>
          <p className="ck-hero__text">
            Fill in your delivery details, choose how you want to pay, and review
            your order before placing it.
          </p>
        </div>

      </div>

      <form className="ck-layout" onSubmit={handleSubmit}>
        <CheckoutForm form={form} onChange={handleChange} states={states} />
        <CheckoutSummary
          cartItems={cartItems}
          subtotal={formatPrice(subtotal)}
          shipping={formatPrice(shipping)}
          total={formatPrice(total)}
        />
      </form>
    </section>
  );
};

export default Checkout;
