import React, { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import products from "../../products/products";
import ProductCard from "../../products/ProductCard";
import "./TopSellers.css";

const CARD_WIDTH = 260;
const GAP = 16;
const PER_PAGE = 4;
const MAX_ITEMS = 15;

export default function TopSellers() {

  const scrollRef = useRef(null);

  const topSelling = useMemo(() => {
    return products.filter(p => p.topSelling).slice(0, MAX_ITEMS);
  }, []);

  const scrollByPage = (dir) => {
    const step = (CARD_WIDTH + GAP) * PER_PAGE;
    scrollRef.current?.scrollBy({
      left: dir === "left" ? -step : step,
      behavior: "smooth",
    });
  };
 


  return (

    <section className="top-selling">

      <div className="ts-bggroup">
      <div className="ts-text">
        <div className="ts-left">
          
          <h2>
            Top-Selling Products <br />
            of the week Collection
          </h2>
        </div>

        <div className="ts-right">
          <p>
            We do not divide our collection to seasons.  
            We create new models every week, and save them all.
          </p>
          <Link to="/shop" className="ts-btn">Shop Now</Link>
        </div>
      </div>

      {/* ===== PRODUCTS + FLOATING ARROWS ===== */}
      <div className="ts-products-wrap">

        {/* VIEWPORT (FORCES 4 PER VIEW) */}
        <div className="ts-viewport">
          <div className="ts-row" ref={scrollRef}>
            {topSelling.map((product, index) => {
              const mod = index % 4;
              let sizeClass = "ts-card--normal";
              if (mod === 1) sizeClass = "ts-card--tall";
              if (mod === 3) sizeClass = "ts-card--short";

              return (
                <div className={`ts-card ${sizeClass}`} key={product.id}>
                  <ProductCard
                    id={product.id}
                    image={product.image}
                    name={product.name}
                    description={product.description}
                    price={product.price}
                    btn={product.buttonText}
                    showActions={true}
                    showDescription={false}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* FLOATING ARROWS (TOP-RIGHT) */}
        <div className="ts-arrows">
          <button onClick={() => scrollByPage("left")}>&lsaquo;</button>
          <button onClick={() => scrollByPage("right")}>&rsaquo;</button>
        </div>

      </div>
      </div>
    </section>
  );
}

