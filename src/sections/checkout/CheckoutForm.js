import React from "react";
import "../../styles/sections/checkout/CheckoutForm.css";

const CheckoutForm = ({ form, onChange, states }) => {
  return (
    <div className="ck-form">
      <section className="ck-card">
        <div className="ck-head">
          <h2>Customer information</h2>
        </div>

        <div className="ck-grid ck-grid--two">
          <label className="ck-field">
            <span>First name</span>
            <input
              type="text"
              value={form.firstName}
              onChange={(event) => onChange("firstName", event.target.value)}
              required
            />
          </label>

          <label className="ck-field">
            <span>Last name</span>
            <input
              type="text"
              value={form.lastName}
              onChange={(event) => onChange("lastName", event.target.value)}
              required
            />
          </label>
        </div>

        <div className="ck-grid ck-grid--two">
          <label className="ck-field">
            <span>Email address</span>
            <input
              type="email"
              value={form.email}
              onChange={(event) => onChange("email", event.target.value)}
              required
            />
          </label>

          <label className="ck-field">
            <span>Phone number</span>
            <input
              type="tel"
              value={form.phone}
              onChange={(event) => onChange("phone", event.target.value)}
              required
            />
          </label>
        </div>
      </section>

      <section className="ck-card">
        <div className="ck-head">
          <p className="ck-head__tag">Delivery</p>
          <h2>Shipping details</h2>
        </div>

        <div className="ck-grid">
          <label className="ck-field">
            <span>Address</span>
            <input
              type="text"
              value={form.address}
              onChange={(event) => onChange("address", event.target.value)}
              required
            />
          </label>
        </div>

        <div className="ck-grid ck-grid--two">
          <label className="ck-field">
            <span>State</span>
            <select
              value={form.state}
              onChange={(event) => onChange("state", event.target.value)}
              required
            >
              <option value="">Select state</option>
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </label>

          <label className="ck-field">
            <span>City</span>
            <input
              type="text"
              value={form.city}
              onChange={(event) => onChange("city", event.target.value)}
              required
            />
          </label>
        </div>

        <div className="ck-grid">
          <label className="ck-field">
            <span>Order note</span>
            <textarea
              rows="4"
              value={form.note}
              onChange={(event) => onChange("note", event.target.value)}
              placeholder="Optional note for delivery instructions."
            />
          </label>
        </div>
      </section>

      <section className="ck-card">
        <div className="ck-head">
          <p className="ck-head__tag">Payment</p>
          <h2>Choose payment method</h2>
        </div>

        <label className="ck-pay">
          <input
            type="radio"
            name="payment"
            value="bank-transfer"
            required
            checked={form.payment === "bank-transfer"}
            onChange={(event) => onChange("payment", event.target.value)}
          />
          <span>
            <strong>Bank transfer (demo)</strong>
            <small>No money or receipt is needed to try this checkout.</small>
          </span>
        </label>

        <label className="ck-pay">
          <input
            type="radio"
            name="payment"
            value="card"
            disabled
          />
          <span>
            <strong>Card payment</strong>
            <small>Coming soon</small>
          </span>
        </label>
      </section>
    </div>
  );
};

export default CheckoutForm;
