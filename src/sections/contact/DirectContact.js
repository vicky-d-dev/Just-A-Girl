import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import "../../styles/sections/contact/DirectContact.css";

export default function DirectContact() {
  return (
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
  );
}
