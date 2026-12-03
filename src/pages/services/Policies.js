import React from "react";
import "../../styles/pages/services/Policies.css";

const Policies = () => {
  return (
    <section className="pol">
      <div className="pol__hero">
        <p className="pol__tag">Policies</p>
        <h1>Simple store policies and terms.</h1>
        <p className="pol__intro">
          This page keeps the main expectations clear without making the site
          feel heavy or over-explained.
        </p>
      </div>

      <div className="pol__grid">
        <article className="pol__card">
          <h2>Privacy Policy</h2>
          <p>
            We only use customer details needed to process orders, respond to
            enquiries, and support your shopping experience with Just A Girl.
          </p>
        </article>

        <article className="pol__card">
          <h2>Terms of Use</h2>
          <p>
            By using this website, you agree to provide correct order details
            and to use the store in a respectful and lawful way.
          </p>
        </article>

        <article className="pol__card">
          <h2>Orders and Support</h2>
          <p>
            If there is an issue with your order, item condition, or delivery,
            contact us directly so we can review it and guide you on the next
            step.
          </p>
        </article>
      </div>
    </section>
  );
};

export default Policies;
