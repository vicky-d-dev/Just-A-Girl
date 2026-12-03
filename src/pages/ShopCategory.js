import React, { useContext } from "react";
import { ProductContext } from "../products/ProductContext";
import ProductListing from "../products/ProductListing";

const ShopCategory = ({ category }) => {
  const { products } = useContext(ProductContext);
  const filteredProducts = products.filter(
    (product) => product.category === category
  );

  return (
    <ProductListing
      category={category}
      products={filteredProducts}
    />
  );
};

export default ShopCategory;
