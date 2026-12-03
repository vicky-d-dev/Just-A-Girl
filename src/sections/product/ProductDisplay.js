import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faHeart,
  faMinus,
  faPlus,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import { ProductContext } from "../../products/ProductContext";
import Breadcrumbs from "./Breadcrumbs";
import ProductCard from "../../shared/ProductCard";
import "../../styles/sections/product/ProductDisplay.css";
import solidStar from "../../assets/icons/star-solid-full.svg";
import dullStar from "../../assets/icons/star-dull.svg";

const CATEGORY_LINKS = {
  "D'Glow Rooms": "/skinsanctuary",
  "Accessory Vault": "/accessories",
  "Fashion Lounge": "/fashionedits",
  "Girly Heaven": "/girlyspacedecor",
};

const ProductDisplay = ({ product }) => {
  const { products, addToCart, toggleWishlist, isInWishlist } =
    useContext(ProductContext);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAddedToCart(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product]);

  useEffect(() => {
    if (!addedToCart) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setAddedToCart(false);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [addedToCart]);

  if (!product) {
    return (
      <div className="product-display product-display--missing">
        Product not found.
      </div>
    );
  }

  const categoryLink = CATEGORY_LINKS[product.category] || "/shop";
  const savedToWishlist = isInWishlist(product.id);
  
  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setAddedToCart(true);
  };

  return (
    <section className="product-display">
      <div className="product-display__top">
        <div className="productdisplay-left">
          <div className="productdisplay-img">
            <img
              className="productdisplay-main-img"
              src={product.image}
              alt={product.name}
            />
          </div>
        </div>

        <div className="productdisplay-right">
          <Breadcrumbs product={product} />
          <p className="productdisplay-label">{product.category}</p>
          <h1>{product.name}</h1>

          <div className="productdisplay-right-star">
            <div className="productdisplay-stars" aria-label="Rated 4 out of 5 stars">
              <img src={solidStar} alt="" aria-hidden="true" />
              <img src={solidStar} alt="" aria-hidden="true" />
              <img src={solidStar} alt="" aria-hidden="true" />
              <img src={solidStar} alt="" aria-hidden="true" />
              <img src={dullStar} alt="" aria-hidden="true" />
            </div>
            <p>4.0 rating | 122 reviews</p>
          </div>

          <p className="productdisplay-price">₦{product.price}</p>

          <div className="productdisplay-meta">
            <p className="productdisplay-stock">In stock</p>
          </div>

          <div className="productdisplay-description">
            <p>{product.description || "No description available."}</p>
          </div>

          <div className="productdisplay-action-block">
            <div className="productdisplay-action-row">
              <div className="productdisplay-quantity">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={decreaseQuantity}
                >
                  <FontAwesomeIcon icon={faMinus} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={increaseQuantity}
                >
                  <FontAwesomeIcon icon={faPlus} />
                </button>
              </div>

              <button
                className={`productdisplay-btn-add ${
                  addedToCart ? "productdisplay-btn-add--added" : ""
                }`}
                type="button"
                onClick={handleAddToCart}
              >
                {addedToCart ? "Added to Cart" : "Add to Cart"}
              </button>
            </div>

            <button
              type="button"
              className={`productdisplay-wishlist ${
                savedToWishlist ? "productdisplay-wishlist--active" : ""
              }`}
              onClick={() => toggleWishlist(product.id)}
            >
              <FontAwesomeIcon icon={faHeart} />
              Add to Wishlist
            </button>
          </div>

          <article className="productdisplay-benefit-card">
            <div className="productdisplay-benefit-icon">
              <FontAwesomeIcon icon={faTruckFast} />
            </div>
            <div>
              <h3>Fast order handling</h3>
              <p>
                Orders are prepared quickly so your product gets moving without
                unnecessary delay.
              </p>
            </div>
          </article>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="productdisplay-related">
          <div className="productdisplay-related-header">
            <div>
              <p className="productdisplay-panel-label">More to explore</p>
              <h2>You may also like</h2>
            </div>

            <Link className="productdisplay-related-link" to={categoryLink}>
              View category
              <FontAwesomeIcon icon={faChevronRight} />
            </Link>
          </div>

          <div className="productdisplay-related-grid">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                id={item.id}
                image={item.image}
                name={item.name}
                description={item.description}
                price={item.price}
                btn={item.buttonText}
              />
            ))}
          </div>
        </section>
      )}
    </section>
  );
};

export default ProductDisplay;
