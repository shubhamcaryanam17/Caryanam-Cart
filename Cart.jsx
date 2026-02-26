import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cartItems, removeItem, placeOrder } = useContext(CartContext);
  const [paymentMethod, setPaymentMethod] = useState("Cash");

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2>Cart</h2>

      {cartItems.map((item) => (
        <div key={item.id} style={{ marginBottom: "15px" }}>
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      {cartItems.length > 0 && (
        <>
          <h4>Select Payment</h4>

          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Card">Card</option>
          </select>

          <br /><br />

          <button
            onClick={() => placeOrder(paymentMethod)}
            style={{
              padding: "10px 20px",
              background: "green",
              color: "white",
              border: "none",
            }}
          >
            Pay & Place Order
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;