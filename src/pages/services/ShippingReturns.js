import React from "react";
import Button from "../../shared/Button";
import "../../styles/pages/services/SupportPages.css";

const ShippingReturns = () => {
  return (
    <section className="sup">
      <div className="sup__card">
        <p className="sup__tag">Shipping &amp; Returns</p>
        <h1>This page is in progress.</h1>
        <p className="sup__text">
          A fuller shipping and returns guide will live here soon. Until then,
          please contact us directly if you need delivery, return, or damaged
          item support.
        </p>
        <div className="sup__actions">
          <Button to="/contact-us" variant="primary" className="sup__btn">
            Contact Us
          </Button>
          <Button to="/policies" variant="secondary" className="sup__btn">
            View Policies
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ShippingReturns;
