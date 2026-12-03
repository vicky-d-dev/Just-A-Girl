import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  faPaperPlane,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import contactImage from "../assets/hero/homechat.jpg";
import Button from "../shared/Button/Button";
import "./ContactUs.css";

const initialFormValues = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const idleState = { status: "idle", message: "" };
const feedbackDurationMs = 8000;

const ContactUs = () => {
  const contactEndpoint = process.env.REACT_APP_CONTACT_FORM_ENDPOINT;
  const [formValues, setFormValues] = useState(initialFormValues);
  const [submitState, setSubmitState] = useState(idleState);

  useEffect(() => {
    if (!submitState.message) return;

    const timer = window.setTimeout(() => setSubmitState(idleState), feedbackDurationMs);
    return () => window.clearTimeout(timer);
  }, [submitState]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (submitState.message) setSubmitState(idleState);
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formValues.phone.trim()) {
      setSubmitState({ status: "error", message: "Please enter a phone number we can reach you on." });
      return;
    }

    if (!contactEndpoint) {
      setSubmitState({
        status: "error",
        message: "Your message hasn't been sent. Please try again later or contact us on WhatsApp.",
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

      <section className="contact-layout">
        <aside className="direct-contact" aria-labelledby="direct-title">
          <p className="contact-label">Support details</p>
          <h2 id="direct-title">Prefer a direct line?</h2>
          <p>Call or chat with us about your order. We reply during business hours.</p>

          <div className="contact-links">
            <a href="tel:+2349077967230">
              <FontAwesomeIcon icon={faPhone} />
              <span>Call us <small>+234 907 796 7230</small></span>
            </a>
            <a href="https://wa.me/2349077967230" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faWhatsapp} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
          <Link className="faq-link" to="/#faq">Visit the FAQ</Link>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit} id="contact-form">
          <h2>Send us a message</h2>
          <p className="contact-welcome">
            Hey lovely, what's on your mind? From order questions to outfit dilemmas, we're all ears.
          </p>

          <div className="contact-fields">
            <label>
              <span>Name</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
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
                autoComplete="email"
                placeholder="you@example.com"
                value={formValues.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span>Phone number</span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="A number we can call"
                value={formValues.phone}
                onChange={handleChange}
                required
              />
            </label>

            <label>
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

            <label className="message-field">
              <span>Message</span>
              <textarea
                name="message"
                rows="4"
                placeholder="Share the details here..."
                value={formValues.message}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <div className="contact-actions">
            <Button
              type="submit"
              variant="primary"
              disabled={submitState.status === "submitting"}
            >
              <FontAwesomeIcon icon={faPaperPlane} />
              <span>
                {submitState.status === "submitting" ? "Sending..." : "Send Message"}
              </span>
            </Button>

            {submitState.message && (
              <p role="status" className="contact-note" data-status={submitState.status}>
                {submitState.message}
              </p>
            )}
          </div>
        </form>
      </section>
    </main>
  );
};

export default ContactUs;
