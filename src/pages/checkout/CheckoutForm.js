import React from "react";

const CheckoutForm = ({ form, onChange, states }) => {
  const isBankTransfer = form.payment === "bank-transfer";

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
            value="pay-on-delivery"
            checked={form.payment === "pay-on-delivery"}
            onChange={(event) => onChange("payment", event.target.value)}
          />
          <span>
            <strong>Pay on delivery</strong>
            <small>Best for local confirmation before handoff.</small>
          </span>
        </label>

        <label className="ck-pay">
          <input
            type="radio"
            name="payment"
            value="bank-transfer"
            checked={form.payment === "bank-transfer"}
            onChange={(event) => onChange("payment", event.target.value)}
          />
          <span>
            <strong>Bank transfer</strong>
            <small>We confirm account details after order placement.</small>
          </span>
        </label>

        {isBankTransfer && (
          <div className="ck-bank">
            <div className="ck-bank__info">
              <p className="ck-bank__label">Transfer details</p>
              <h3>Just A Girl Store</h3>
              <div className="ck-bank__rows">
                <div className="ck-bank__row">
                  <span>Bank</span>
                  <strong>Bank</strong>
                </div>
                <div className="ck-bank__row">
                  <span>Account number</span>
                  <strong>2034567891</strong>
                </div>
                <div className="ck-bank__row">
                  <span>Account name</span>
                  <strong>Just A Girl Store</strong>
                </div>
              </div>
            </div>

            <label className="ck-field ck-field--file">
              <span>Upload payment receipt</span>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={(event) => onChange("receipt", event.target.files?.[0] || null)}
                required={isBankTransfer}
              />
              <small>
                Accepted formats: JPG, PNG, or PDF.
                {form.receipt ? ` Selected: ${form.receipt.name}` : ""}
              </small>
            </label>
          </div>
        )}

        <label className="ck-pay">
          <input
            type="radio"
            name="payment"
            value="card-payment-soon"
            checked={form.payment === "card-payment-soon"}
            onChange={(event) => onChange("payment", event.target.value)}
          />
          <span>
            <strong>Card payment</strong>
            <small>Coming soon for direct online checkout.</small>
          </span>
        </label>
      </section>
    </div>
  );
};

export default CheckoutForm;
