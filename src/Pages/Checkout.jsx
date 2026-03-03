import React from "react";

const Checkout = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order Placed Successfully!");
  };

  return (
    <div style={{padding:"40px"}}>
      <h2>Checkout</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Full Name" required/>
        <input placeholder="Address" required/>
        <input placeholder="Phone" required/>
        <input placeholder="Card Number" required/>
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
};

export default Checkout;