import heroImage from "../../assets/hero/about-hero.jpg";
import "../../styles/sections/about/AboutIntro.css";

export default function AboutIntro() {
  return (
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
  );
}
