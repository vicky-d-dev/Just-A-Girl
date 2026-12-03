import Button from "../../shared/Button";
import "../../styles/sections/about/ExploreShop.css";

export default function ExploreShop() {
  return (
    <section className="about__cta">
      <div>
        <p className="about__label">Keep Exploring</p>
        <h2>Ready to discover the pieces that match your vibe?</h2>
      </div>

      <div className="about__actions">
        <Button className="about__btn" variant="primary" to="/shop">
          Shop All
        </Button>
        <Button className="about__btn" variant="secondary" to="/contact-us">
          Contact Us
        </Button>
      </div>
    </section>
  );
}
