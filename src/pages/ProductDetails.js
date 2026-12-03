import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../products/ProductContext";
import ProductDisplay from "../sections/product/ProductDisplay";

const ProductDetails = () => {
  const { products } = useContext(ProductContext);
  const { productId } = useParams();
  const product = products.find((p) => p.id === Number(productId));

  return (
    <div className="shoP-PRO">
      <ProductDisplay product={product} />
    </div>
  );
};

export default ProductDetails;
