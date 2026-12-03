import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSquareFacebook,
  faSquareInstagram,
  faTiktok,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import brandLogo from "../assets/brand/logo-main.png";
import "../styles/layout/Footer.css";

const Footer = () => {
  const contactEmail = "justagirlhub@gmail.com";
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();

    const nextEmail = newsletterEmail.trim();

    if (!nextEmail) {
      return;
    }

    setIsSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer className="site-footer">

      <div className="site-footer__shell">

        <section className="site-footer__newsletter">
          <div className="site-footer__newsletter-copy">
            <p className="site-footer__eyebrow">Newsletter</p>
            <h2>Subscribe to get updates on our latest collections</h2>
            <p className="site-footer__newsletter-text">
              New arrivals, curated edits, and soft-life finds sent your way.
            </p>

            <form
              className="site-footer__newsletter-form"
              onSubmit={handleNewsletterSubmit}
            >
              <label className="site-footer__field">
                <FontAwesomeIcon icon={faEnvelope} />
                <input
                  type="email"
                  name="newsletter-email"
                  placeholder="Enter your email"
                  aria-label="Enter your email"
                  value={newsletterEmail}
                  onChange={(event) => {
                    setNewsletterEmail(event.target.value);
                    if (isSubscribed) {
                      setIsSubscribed(false);
                    }
                  }}
                />
              </label>
              <button type="submit">Subscribe</button>
            </form>

            {isSubscribed && (
              <p className="site-footer__newsletter-success">
                Thanks. You&apos;re on the list for new drops and updates.
              </p>
            )}

            <p className="site-footer__newsletter-note">
              You can unsubscribe at any time. Read our{" "}
              <Link to="/policies">policy page</Link> for more on store updates.
            </p>
          </div>

        </section>

        <div className="site-footer__main">

          <div className="site-footer__brand">

            <img src={brandLogo} alt="Just A Girl logo" />
            <p>
              Curated beauty, fashion, accessories, and decor for women who
              love intentional details and effortless style.
            </p>

            <div className="site-footer__socials">
              <a
                href="https://facebook.com/victorious.malll"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FontAwesomeIcon icon={faSquareFacebook} />
              </a>
              <a
                href="https://instagram.com/victorious.malll"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FontAwesomeIcon icon={faSquareInstagram} />
              </a>
              <a
                href="https://tiktok.com/@victorious.malll"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
              >
                <FontAwesomeIcon icon={faTiktok} />
              </a>
              <a
                href="https://wa.me/2349077967230"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
              </a>
            </div>
          </div>

          <div className="site-footer__column">
            <h3>Company</h3>
            <Link to="/aboutUs">About</Link>
            <Link to="/aboutUs">Our Story</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact-us">Contact Us</Link>
          </div>

          <div className="site-footer__column">
            <h3>Support</h3>
            <Link to="/#faq">FAQ</Link>
            <Link to="/shipping-returns">Shipping &amp; Returns</Link>
            <Link to="/track-order">Track Order</Link>
            <Link to="/policies">Policies</Link>
          </div>

          <div className="site-footer__column">
            <h3>Shop</h3>
            <Link to="/skinsanctuary">D&apos;Glow Rooms</Link>
            <Link to="/accessories">Accessory Vault</Link>
            <Link to="/fashionedits">Fashion Lounge</Link>
            <Link to="/girlyspacedecor">Girly Heaven</Link>
          </div>

          <div className="site-footer__contact">
            <h3>Contact Us</h3>

            <a href="tel:+2349077967230">
              <FontAwesomeIcon icon={faPhone} />
              <span>+234 907 796 7230</span>
            </a>

            <a href={`mailto:${contactEmail}`}>
              <FontAwesomeIcon icon={faEnvelope} />
              <span>{contactEmail}</span>
            </a>

            <p>
              <FontAwesomeIcon icon={faLocationDot} />
              <span>Oshiri, Ikeja, Lagos, Nigeria</span>
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>&copy; {new Date().getFullYear()} Just A Girl. All rights reserved.</p>

          <div className="site-footer__bottom-links">
            <Link to="/policies">Privacy Policy</Link>
            <Link to="/policies">Terms of Use</Link>
            <Link to="/contact-us">Contact</Link>
            <Link to="/shop">Shop</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
