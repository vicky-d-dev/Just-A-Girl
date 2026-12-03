import promiseImage from "../../assets/hero/homecurated.jpg";

export default function BrandPromise() {
  return (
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
  );
}
