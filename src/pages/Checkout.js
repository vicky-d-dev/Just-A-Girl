import React, { useContext, useMemo, useState } from "react";
import { ProductContext } from "../products/ProductContext";
import CheckoutForm from "../sections/checkout/CheckoutForm";
import CheckoutSummary from "../sections/checkout/CheckoutSummary";
import CheckoutEmpty from "../sections/checkout/CheckoutEmpty";
import CheckoutConfirmation from "../sections/checkout/CheckoutConfirmation";
import "../styles/pages/Checkout.css";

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
      <CheckoutConfirmation
        orderInfo={orderInfo}
        onStartAnotherOrder={() => {
          setSubmitted(false);
          setOrderInfo(null);
        }}
      />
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
