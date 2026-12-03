import React, { useMemo } from "react";
import products from "../../products/products";
import ProductCard from "../../shared/ProductCard";
import "../../styles/sections/home/HotSearch.css";

// ✅ List your product IDs in the order you want them to appear
const HOT_SEARCH_ORDER = [32,49,61,65,71,28,35,39,44,41,6,8,11]; // replace with your actual IDs

export default function HotSearch() {
  const hotSearchItems = useMemo(() => {
   const hotMap = Object.fromEntries(
  products.map(p => [p.id, p])
);
    return HOT_SEARCH_ORDER.map(id => hotMap[id]).filter(Boolean);
  }, []);

  return (
    
    <section className="hot-search">
      <div className="hot"> 
      <div className="hs-text">
        <h2>Most Searched <br /> For the Week</h2>
        
      </div>

      <div className="hs-products-wrap">
        <div className="hs-viewport">
          <div className="hs-track">
            {hotSearchItems.map((product, index) => {
              return (
                <div className="hs-card" key={`${product.id}-${index}`}>
                  <ProductCard
                    id={product.id}
                    image={product.image}
                    name={product.name}
                    description={product.description}
                    price={product.price}
                    btn={product.buttonText}
                    showActions={true}
                    showQuickView={false}
                    showDescription={false}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
       </div>
    </section>
  );
}
