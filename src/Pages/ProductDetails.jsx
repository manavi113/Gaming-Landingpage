import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";

import products from "../data/product";
import { CartContext } from "../context/CartContext";
import QuantitySelector from "../Component/QuantitySelector/QuantitySelector";

const ProductDetails = () => {

  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);

  if (!product) return <h2>Product Not Found</h2>;

  return (
    <div style={{padding:"40px"}}>
      <img src={product.image} width="300"/>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <h3>₹ {product.price}</h3>

      <QuantitySelector quantity={quantity} setQuantity={setQuantity}/>

      <button onClick={()=>{
        for(let i=0;i<quantity;i++){
          addToCart(product)
        }
      }}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetails;