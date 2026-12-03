import "../../styles/sections/about/BrandValues.css";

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

export default function BrandValues() {
  return (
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
  );
}
