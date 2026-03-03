import React from "react";

const QuantitySelector = ({ quantity, setQuantity }) => {
  return (
    <div>
      <button onClick={() => setQuantity(quantity - 1)} disabled={quantity === 1}>-</button>
      <span style={{margin:"0 10px"}}>{quantity}</span>
      <button onClick={() => setQuantity(quantity + 1)}>+</button>
    </div>
  );
};

export default QuantitySelector;