import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import ProductCard from "./ProductCard";
import { normQuery, searchProducts, sortProducts } from "../products/productSearch";
import SearchBar from "./SearchBar";
import "../styles/shared/ProductListing.css";

const ProductListing = ({
  products,
  category,
  emptyMessage = "No products available yet. Updates will be released soon, stay tuned.",
}) => {
  const navigate = useNavigate();
  const itemsPerPage = 12;
  const [selectedPage, setSelectedPage] = useState(1);
  const [sortOption, setSortOption] = useState("default");
  const [searchTerm, setSearchTerm] = useState("");
  const searchInput = useRef(null);

  useEffect(() => {
    setSelectedPage(1);
  }, [category, sortOption, searchTerm]);

  const normalizedSearch = normQuery(searchTerm);
  const filteredProducts = searchProducts(products, searchTerm);
  const sortedProducts = sortProducts(filteredProducts, sortOption);
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const currentPage = Math.min(selectedPage, Math.max(1, totalPages));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = sortedProducts.slice(startIndex, endIndex);

  const handlePageChange = (pageNum) => {
    setSelectedPage(pageNum);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePick = (product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="shop-category-page">
      {products.length > 0 && (
        <div className="shop-category-controls">
          <div className="shop-category-controls-left">
            <div className="shop-search" data-filled={Boolean(searchTerm)}>
              <button
                type="button"
                className="shop-search-toggle"
                aria-label="Open product search"
                onClick={() => searchInput.current.focus()}
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} />
              </button>

              <SearchBar
                inputRef={searchInput}
                products={products}
                value={searchTerm}
                onChange={setSearchTerm}
                onPick={handlePick}
                className="shop-search-bar"
              />
            </div>

            <p className="item-count">
              {sortedProducts.length > 0
                ? `Showing ${startIndex + 1}-${Math.min(
                    endIndex,
                    sortedProducts.length
                  )} of ${sortedProducts.length} items`
                : "Showing 0 items"}
            </p>
          </div>

          <div className="sort-by">
            <label htmlFor="sort">Sort by:</label>
            <select
              id="sort"
              name="sort"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>
      )}

      <div className="shop-category-products">
        {currentItems.length === 0 ? (
          <p className="no-products">
            {normalizedSearch
              ? `No products match "${searchTerm}".`
              : emptyMessage}
          </p>
        ) : (
          <>
            <div className="product-grid">
              {currentItems.map((product) => (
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
              <div className="pagination">
                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index}
                    className={`page-btn ${
                      currentPage === index + 1 ? "active" : ""
                    }`}
                    onClick={() => handlePageChange(index + 1)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProductListing;
