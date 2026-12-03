import React, { useEffect, useMemo, useRef, useState } from "react";
import { searchProducts } from "../products/productSearch";
import "../styles/shared/SearchBar.css";

const SearchBar = ({
  inputRef,
  products,
  value,
  onChange,
  onSubmit,
  onPick,
  placeholder = "Search products",
  limit = 5,
  className = "",
}) => {
  const wrapRef = useRef(null);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const onClick = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setFocused(false);
      }
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("touchstart", onClick);

    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("touchstart", onClick);
    };
  }, []);

  const query = value.trim();
  const suggestions = useMemo(() => {
    if (!query) {
      return [];
    }

    return searchProducts(products, query).slice(0, limit);
  }, [limit, products, query]);

  const showDrop = focused && query.length > 0;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!query) {
      return;
    }

    setFocused(false);

    if (onSubmit) {
      onSubmit(query);
    } else {
      inputRef?.current?.blur();
    }
  };

  const handlePick = (product) => {
    setFocused(false);

    if (onPick) {
      onPick(product);
    }
  };

  return (
    <div className={`searchbar ${className}`.trim()} ref={wrapRef}>
      <form className="searchbar__form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="search"
          className="searchbar__input"
          placeholder={placeholder}
          value={value}
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          aria-label={placeholder}
          aria-autocomplete="list"
          onFocus={() => setFocused(true)}
          onChange={(event) => onChange(event.target.value)}
        />
        {onSubmit && (
          <button type="submit" className="searchbar__submit">
            Search
          </button>
        )}
      </form>

      {showDrop && (
        <div className="searchbar__drop">
          {suggestions.length > 0 ? (
            suggestions.map((product) => (
              <button
                key={product.id}
                type="button"
                className="searchbar__item"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => handlePick(product)}
              >
                <img
                  src={product.image}
                  alt=""
                  className="searchbar__thumb"
                  loading="lazy"
                />
                <span className="searchbar__meta">
                  <span className="searchbar__name">{product.name}</span>
                  <span className="searchbar__price">₦{product.price}</span>
                </span>
              </button>
            ))
          ) : (
            <div className="searchbar__empty">No matching products found.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
