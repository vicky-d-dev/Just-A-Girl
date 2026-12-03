import React, { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "../products/ProductContext";
import "../styles/pages/Wishlist.css";

const Wishlist = () => {
  const [addedItems, setAddedItems] = useState({});
  const addedTimersRef = useRef({});
  const { wishlistItems, addToCart, removeFromWishlist } =
    useContext(ProductContext);

  useEffect(() => {
    const timers = addedTimersRef.current;

    return () => {
      Object.values(timers).forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const handleAddToCart = (productId) => {
    addToCart(productId);
    setAddedItems((current) => ({ ...current, [productId]: true }));

    if (addedTimersRef.current[productId]) {
      window.clearTimeout(addedTimersRef.current[productId]);
    }

    addedTimersRef.current[productId] = window.setTimeout(() => {
      setAddedItems((current) => {
        const nextState = { ...current };
        delete nextState[productId];
        return nextState;
      });
      delete addedTimersRef.current[productId];
    }, 900);
  };

  return (
    <section className="wishlist-page">
      <p className="wishlist-page__intro">
        Keep track of favorites you may want to come back to.
      </p>

      {wishlistItems.length === 0 ? (
        <p className="wishlist-page__empty">Your wishlist is empty for now.</p>
      ) : (
        <div className="wishlist-page__grid">
          {wishlistItems.map((item) => (
            <article key={item.id} className="wishlist-page__card">
              <Link to={`/product/${item.id}`} className="wishlist-page__media">
                <img src={item.image} alt={item.name} />
              </Link>

              <div className="wishlist-page__content">
                <div className="wishlist-page__top">
                  <h2>{item.name}</h2>
                  <button
                    type="button"
                    className="wishlist-page__remove"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <div className="wishlist-page__bottom">
                  <p className="wishlist-page__price">₦{item.price}</p>

                  <button
                    type="button"
                    className={
                      addedItems[item.id]
                        ? "wishlist-page__add wishlist-page__add--added"
                        : "wishlist-page__add"
                    }
                    onClick={() => handleAddToCart(item.id)}
                  >
                    {addedItems[item.id] ? "Added" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Wishlist;
