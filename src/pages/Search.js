import React, { useContext, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ProductContext } from "../products/ProductContext";
import ProductCard from "../shared/ProductCard";
import { normQuery, searchProducts, sortProducts } from "../products/productSearch";
import "../styles/pages/Search.css";

const ITEMS_PER_PAGE = 12;

const Search = () => {
  const { products } = useContext(ProductContext);
  const [params] = useSearchParams();
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);

  const query = params.get("q") || "";
  const cleanQuery = normQuery(query);

  useEffect(() => {
    setPage(1);
  }, [cleanQuery, sort]);

  const foundProducts = sortProducts(searchProducts(products, query), sort);
  const totalPages = Math.ceil(foundProducts.length / ITEMS_PER_PAGE);
  const start = (page - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const visibleProducts = foundProducts.slice(start, end);

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="sea">
      <section className="sea-body">
        <div className="sea-bar">
          <p className="sea-meta">
            {cleanQuery
              ? foundProducts.length > 0
                ? `Showing ${start + 1}-${Math.min(end, foundProducts.length)} of ${foundProducts.length} results for "${query}"`
                : `No results found for "${query}"`
              : foundProducts.length > 0
                ? `Showing ${start + 1}-${Math.min(end, foundProducts.length)} of ${foundProducts.length} products`
                : "No products available yet."}
          </p>

          <div className="sea-sort">
            <label htmlFor="sea-sort">Sort by:</label>
            <select
              id="sea-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {visibleProducts.length === 0 ? (
          
          <div className="sea-empty">
            <h2>No matching products yet</h2>
            <p>Try a product name, category, or another keyword.</p>
            <Link to="/shop">Browse all products</Link>
          </div>
        ) : (
          <>
            <div className="sea-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  image={product.image}
                  description={product.description}
                  price={product.price}
                  btn={product.buttonText}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="sea-pages">
                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`sea-page ${page === index + 1 ? "is-on" : ""}`}
                    onClick={() => handlePageChange(index + 1)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
};

export default Search;
