import React, { useContext } from "react";
import ProductListing from "../products/ProductListing";
import { ProductContext } from "../products/ProductContext";

const Shop = () => {
  const { products } = useContext(ProductContext);

  return (
    <ProductListing
      products={products}
   
    />
  );
};

export default Shop;
