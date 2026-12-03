import contactImage from "../../assets/hero/homechat.jpg";
import "../../styles/sections/contact/ContactIntro.css";

export default function ContactIntro() {
  return (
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
  );
}
