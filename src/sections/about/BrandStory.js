import storyImage from "../../assets/hero/about-section.png";

export default function BrandStory() {
  return (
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
  );
}
