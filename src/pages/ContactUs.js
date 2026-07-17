import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  faClock,
  faEnvelope,
  faLocationDot,
  faPaperPlane,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import contactImage from "../assets/hero/homechat.jpg";
import Button from "../shared/Button/Button";
import "./ContactUs.css";

const supportTopics = [
  {
    title: "Order Help",
    text: "Reach out if you need updates, changes, or help with an order already placed.",
  },
  {
    title: "Product Questions",
    text: "Need help choosing the right item or understanding a product before you buy?",
  },
  {
    title: "Shipping & Returns",
    text: "We can guide you through delivery questions, return concerns, or damaged-item issues.",
  },
];

const initialFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const ContactUs = () => {
  const contactEmail = "justagirlhub@gmail.com";
  const contactEndpoint = process.env.REACT_APP_CONTACT_FORM_ENDPOINT;
  const [formValues, setFormValues] = useState(initialFormValues);
  const [submitState, setSubmitState] = useState({
    status: "idle",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!contactEndpoint) {
      const subject = encodeURIComponent(`Contact Form: ${formValues.subject}`);
      const body = encodeURIComponent(
        `Name: ${formValues.name}\nEmail: ${formValues.email}\n\n${formValues.message}`
      );

      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
      setSubmitState({
        status: "fallback",
        message: `Your email app should open now with the message addressed to ${contactEmail}. Add a form endpoint later to send messages directly from the site.`,
      });
      return;
    }

    setSubmitState({ status: "submitting", message: "" });

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formValues),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setFormValues(initialFormValues);
      setSubmitState({
        status: "success",
        message: "Your message has been sent. We will get back to you as soon as we can.",
      });
    } catch (error) {
      setSubmitState({
        status: "error",
        message:
          "We could not send your message right now. Please try again or use WhatsApp for faster help.",
      });
    }
  };

  return (
    <main className="contact">
      <section className="contact__hero">
        <div className="contact__copy">
          <h1>We're here to help with your order, questions, and next soft-life find.</h1>
          <p className="contact__lead">
            Whether you need support with a recent purchase, have a product
            question, or want a quicker way to reach us, this is the best place
            to start.
          </p>
        </div>

        <div className="contact__media">
          <img src={contactImage} alt="Just A Girl online shopping support" />
        </div>
      </section>

      <section className="contact__main">
        <form className="contact__form" onSubmit={handleSubmit} id="contact-form">
          <div>
            <p className="contact__label">Send a Message</p>
            <h2>Tell us what you need help with.</h2>
            <p className="contact__intro">
              Fill the form below and we will get back to you as soon as we can.
            </p>
          </div>

          <div className="contact__fields">
            <label>
              <span>Name</span>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formValues.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span>Email</span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formValues.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="contact__full">
              <span>Subject</span>
              <input
                type="text"
                name="subject"
                placeholder="How can we help?"
                value={formValues.subject}
                onChange={handleChange}
                required
              />
            </label>

            <label className="contact__full">
              <span>Message</span>
              <textarea
                name="message"
                rows="6"
                placeholder="Share the details here..."
                value={formValues.message}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <div className="contact__actions">
            <Button
              type="submit"
              variant="primary"
              className="contact__btn"
              disabled={submitState.status === "submitting"}
            >
              <FontAwesomeIcon icon={faPaperPlane} />
              <span>
                {submitState.status === "submitting" ? "Sending..." : "Send Message"}
              </span>
            </Button>

            {submitState.message && (
              <p className={`contact__note contact__note--${submitState.status}`}>
                {submitState.message}
              </p>
            )}
          </div>
        </form>

        <aside className="contact__info">
          <div>
            <p className="contact__label">Support Details</p>
            <h2>Prefer a direct line instead?</h2>
            <p className="contact__intro">
              If your issue is urgent or you want a faster reply, use the details below.
            </p>
          </div>

          <div className="contact__list">
            <a href="tel:+2349077967230" className="contact__item">
              <span className="contact__icon">
                <FontAwesomeIcon icon={faPhone} />
              </span>
              <span>
                <strong>Phone</strong>
                <small>+234 907 796 7230</small>
              </span>
            </a>

            <a href={`mailto:${contactEmail}`} className="contact__item">
              <span className="contact__icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
              <span>
                <strong>Email</strong>
                <small>{contactEmail}</small>
              </span>
            </a>

            <div className="contact__item">
              <span className="contact__icon">
                <FontAwesomeIcon icon={faLocationDot} />
              </span>
              <span>
                <strong>Location</strong>
                <small>Oshiri, Ikeja, Lagos, Nigeria</small>
              </span>
            </div>

            <div className="contact__item">
              <span className="contact__icon">
                <FontAwesomeIcon icon={faClock} />
              </span>
              <span>
                <strong>Response Time</strong>
                <small>We aim to reply as quickly as possible during active business hours.</small>
              </span>
            </div>
          </div>

          <a
            className="contact__btn contact__btn--wa"
            href="https://wa.me/2349077967230"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faWhatsapp} />
            <span>Message us on WhatsApp</span>
          </a>
        </aside>
      </section>

      <section className="contact__topics">
        <div>
          <p className="contact__label">What You Can Reach Out About</p>
          <h2>We want getting help to feel simple, not stressful.</h2>
        </div>

        <div className="contact__grid">
          {supportTopics.map((topic) => (
            <article key={topic.title} className="contact__card">
              <h3>{topic.title}</h3>
              <p>{topic.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact__cta">
        <div>
          <p className="contact__label">Need A Quick Answer First?</p>
          <h2>You might find it faster in our FAQ section.</h2>
        </div>

        <Button className="contact__btn" variant="secondary" to="/#faq">
          Visit FAQ
        </Button>
      </section>
    </main>
  );
};

export default ContactUs;
