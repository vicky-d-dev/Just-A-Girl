import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import "../styles/shared/ServicePageLayout.css";

const ServicePageLayout = ({
  eyebrow,
  title,
  intro,
  heroImage,
  heroAlt = "",
  heroTag,
  sections = [],
}) => {
  return (
    <section className="service-page">
      {heroImage ? (
        <div
          className="service-hero service-hero--image"
          style={{ backgroundImage: `url(${heroImage})` }}
          role="img"
          aria-label={heroAlt || title}
        >
          <div className="service-hero__overlay">
            {(heroTag || eyebrow) && (
              <p className="service-hero__tag">{heroTag || eyebrow}</p>
            )}
            <h1>{title}</h1>
            <p className="service-intro">{intro}</p>
          </div>
        </div>
      ) : (
        <div className="service-hero">
          {eyebrow && <p className="service-eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          <p className="service-intro">{intro}</p>
        </div>
      )}

      <div className="service-sections">
        {sections.map((section) => (
          <article className="service-card" key={section.heading}>
            {section.image && (
              <div className="service-card__media">
                <img src={section.image} alt={section.imageAlt || section.heading} />
              </div>
            )}

            <div className="service-card__content">
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </div>

            {section.to && (
              <Link
                to={section.to}
                className="service-card__link"
                aria-label={section.cta || `Open ${section.heading}`}
              >
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </Link>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default ServicePageLayout;
