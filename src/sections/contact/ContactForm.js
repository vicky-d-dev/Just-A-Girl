import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import Button from "../../shared/Button";
import "../../styles/sections/contact/ContactForm.css";

const initialFormValues = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const idleState = { status: "idle", message: "" };
const feedbackDurationMs = 8000;

export default function ContactForm() {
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
  );
}
