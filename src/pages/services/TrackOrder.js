import React from "react";
import Button from "../../shared/Button";
import "../../styles/pages/services/SupportPages.css";

const TrackOrder = () => {
  return (
    <section className="sup">
      <div className="sup__card">
        <p className="sup__tag">Track Order</p>
        <h1>This page is in progress.</h1>
        <p className="sup__text">
          Order tracking will be added here once that flow is ready. For now,
          if you need an update on an order, reach out to us directly.
        </p>
        <div className="sup__actions">
          <Button to="/contact-us" variant="primary" className="sup__btn">
            Contact Us
          </Button>
          <Button to="/#faq" variant="secondary" className="sup__btn">
            Check FAQ
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TrackOrder;
