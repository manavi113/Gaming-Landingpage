import React, { useState } from "react";
import products from "../data/product";
import ProductCard from "../Component/ProductCard/ProductCard";
import Filters from "../Component/Filters/Filters";

const Shop = () => {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category ? p.category === category : true)
  );

  return (
    <>
      <Filters 
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"20px"}}>
        {filtered.map(p => <ProductCard key={p.id} product={p}/>)}
      </div>
    </>
  );
};

export default Shop;