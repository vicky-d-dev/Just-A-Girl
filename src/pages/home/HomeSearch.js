import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../../products/ProductContext";
import SearchBar from "../../shared/SearchBar/SearchBar";
import "./HomeSearch.css";

const HomeSearch = () => {
  const navigate = useNavigate();
  const { products } = useContext(ProductContext);
  const [query, setQuery] = useState("");
 
  const handleSubmit = (nextQuery) => {
    navigate(`/search?q=${encodeURIComponent(nextQuery)}`);
  };

  const handlePick = (product) => {
    setQuery("");
    navigate(`/product/${product.id}`);
  };

  return (
    <section className="home-search">
      <SearchBar
        products={products}
        value={query}
        onChange={setQuery}
        onSubmit={handleSubmit}
        onPick={handlePick}
      />
    </section>
  );
};

export default HomeSearch;
