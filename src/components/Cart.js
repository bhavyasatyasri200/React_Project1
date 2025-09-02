import React from "react";

function Cart({ cartItems, incrementQuantity, decrementQuantity }) {
  // Calculate total price of all items in cart
  const calculateTotal = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="cart">
      <h1>Your Cart</h1><br /><br /><br />
      <p>No orders placed</p>
    </div>
  );
}

export default Cart;
