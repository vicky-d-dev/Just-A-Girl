import "../../styles/sections/services/ServiceIntro.css";

export default function ServiceIntro({ image, imageAlt, label, title, description }) {
  return (
    <div
      className="service-hero service-hero--image"
      style={{ backgroundImage: `url(${image})` }}
      role="img"
      aria-label={imageAlt}
    >
      <div className="service-hero__overlay">
        <p className="service-hero__tag">{label}</p>
        <h1>{title}</h1>
        <p className="service-intro">{description}</p>
      </div>
    </div>
  );
}
