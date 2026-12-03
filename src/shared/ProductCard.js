import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { ProductContext } from "../products/ProductContext";
import "../styles/shared/ProductCard.css";

const ProductCard = ({
  id,
  image,
  name,
  description,
  price,
  btn = "Add to cart",
  variant = "normal",
  showActions = true,
  showQuickView = showActions,
  showDescription = true,
  className = "",
}) => {
  const { addToCart, toggleWishlist, isInWishlist } = useContext(ProductContext);
  const savedToWishlist = isInWishlist(id);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (!addedToCart) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setAddedToCart(false);
    }, 900);

    return () => window.clearTimeout(timer);
  }, [addedToCart]);

  const handleAddToCart = () => {
    addToCart(id);
    setAddedToCart(true);
  };

  return (
    <article className={`product-card item item--${variant} ${className}`.trim()}>
      <div className="product-card__image-container item-image-container">
        <Link to={`/product/${id}`}>
          <img src={image} alt={name} />
        </Link>

        {showActions && (
          <>
            <button
              type="button"
              className={`product-card__wishlist heart-icon ${
                savedToWishlist ? "heart-icon--active" : ""
              }`}
              aria-label={`Save ${name} for later`}
              onClick={() => toggleWishlist(id)}
            >
              <FontAwesomeIcon icon={faHeart} className="heart" />
            </button>

            {showQuickView && (
              <Link to={`/product/${id}`} className="product-card__quick-view quick-view-bar">
                Quick View
              </Link>
            )}
          </>
        )}
      </div>

      <div className="product-card__details item-details">
        <div className="product-card__name product-name">
          <Link to={`/product/${id}`}>
            <h4>{name}</h4>
          </Link>
        </div>

        {showDescription && (
          <p className="product-card__description write-up">{description}</p>
        )}

        <div className="product-card__footer price-btn">
          <p className="product-card__price price">₦{price}</p>

          {showActions && (
            <button
              type="button"
              className={`product-card__cta add-to-cart ${
                addedToCart ? "add-to-cart--added" : ""
              }`}
              onClick={handleAddToCart}
            >
              {addedToCart ? "Added" : btn}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
