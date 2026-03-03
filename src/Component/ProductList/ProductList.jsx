import React from "react";
import ProductCard from "../ProductCard/ProductCard";
import products from "../../data/product";

const ProductList = () => {
  return (
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"20px",padding:"40px"}}>
      {products.map(p => (
        <ProductCard key={p.id} product={p}/>
      ))}
    </div>
  );
};

export default ProductList;