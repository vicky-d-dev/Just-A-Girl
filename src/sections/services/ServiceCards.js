import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import "../../styles/sections/services/ServiceCards.css";

export default function ServiceCards({ cards }) {
  return (
    <div className="service-sections">
      {cards.map((card) => (
        <article className="service-card" key={card.heading}>
          {card.image && (
            <div className="service-card__media">
              <img src={card.image} alt={card.imageAlt || card.heading} />
            </div>
          )}

          <div className="service-card__content">
            <h2>{card.heading}</h2>
            <p>{card.body}</p>
          </div>

          {card.to && (
            <Link
              to={card.to}
              className="service-card__link"
              aria-label={card.cta || `Open ${card.heading}`}
            >
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}
