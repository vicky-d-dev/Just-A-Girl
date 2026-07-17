import React from "react";
import heroImage from "../assets/hero/about-hero.jpg";
import storyImage from "../assets/about-section.png";
import promiseImage from "../assets/hero/homecurated.jpg";
import Button from "../shared/Button/Button";
import "./AboutUs.css";

const values = [
  {
    title: "Curated With Intention",
    text: "Every category is selected to feel feminine, expressive, and easy to connect with.",
  },
  {
    title: "Rooted In Confidence",
    text: "We want every order to feel like a reminder that your personal style can be soft, bold, and fully yours.",
  },
  {
    title: "More Than A Store",
    text: "Just A Girl is designed as a lifestyle space where beauty, fashion, and decor belong together naturally.",
  },
];

const AboutUs = () => {
  return (
    <main className="about">
      <section className="about__hero">
        <div className="about__copy">
          <h1>Built for the girl who wants her space, style, and glow to feel like her.</h1>
          <p className="about__lead">
            Just A Girl is a curated online destination for beauty, fashion,
            accessories, and feminine lifestyle pieces that make everyday
            shopping feel more personal.
          </p>
        </div>

        <div className="about__media">
          <img src={heroImage} alt="Just A Girl lifestyle collection" />
        </div>
      </section>

      <section className="about__sec about__story">
        <div className="about__media">
          <img src={storyImage} alt="About Just A Girl brand story" />
        </div>

        <div className="about__body">
          <p className="about__label">Our Story</p>
          <h2>A brand shaped around soft confidence and personal taste.</h2>
          <p>
            Just A Girl began from a simple idea: shopping should not feel
            random, overwhelming, or disconnected. The pieces you choose for
            your skincare routine, wardrobe, and space should feel like they
            belong to the same version of you.
          </p>
          <p>
            That is why the brand brings together categories that naturally live
            side by side in real life. We are building a store that feels
            curated, feminine, and easy to move through, so every find feels
            intentional instead of accidental.
          </p>
        </div>
      </section>

      <section className="about__sec about__values">
        <div className="about__body about__body--wide">
          <p className="about__label">What We Stand For</p>
          <h2>
            The feeling behind the brand matters as much as the products inside
            it.
          </h2>
          <p>
            We are not trying to be everything for everyone. Just A Girl is for
            thoughtful curation, feminine energy, and a shopping experience that
            feels easy to trust and easy to love.
          </p>
        </div>

        <div className="about__grid">
          {values.map((value) => (
            <article key={value.title} className="about__card">
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about__sec about__promise">
        <div className="about__body">
          <p className="about__label">Our Mission</p>
          <h2>To make shopping feel aligned, expressive, and worth coming back to.</h2>
          <p>
            Our mission is to create a space where girls can discover pieces
            that support how they want to look, feel, and live. From glow
            essentials to statement accessories and feminine decor, the goal is
            always the same: thoughtful picks, smoother browsing, and a store
            experience that feels like it understands the mood.
          </p>
          <p>
            We want Just A Girl to keep growing into a trusted lifestyle
            destination, not just a product list. That means clearer curation,
            better shopping flow, and a brand identity that feels warm,
            polished, and true to itself.
          </p>
        </div>

        <div className="about__media">
          <img
            src={promiseImage}
            alt="Curated shopping experience from Just A Girl"
          />
        </div>
      </section>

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
    </main>
  );
};

export default AboutUs;
