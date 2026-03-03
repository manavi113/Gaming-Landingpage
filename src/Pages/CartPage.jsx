import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartPage = () => {

  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((acc,item)=>
    acc + item.price * item.quantity,0);

  return (
    <div style={{padding:"40px"}}>
      <h2>Your Cart</h2>

      {cart.map(item => (
        <div key={item.id}>
          {item.name} - ₹ {item.price} × {item.quantity}
          <button onClick={()=>removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹ {total}</h3>
    </div>
  );
};

export default CartPage;