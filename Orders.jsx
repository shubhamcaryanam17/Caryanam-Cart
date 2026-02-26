import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Orders = () => {
  const { orders } = useContext(CartContext);

  return (
    <div style={{ padding: "30px" }}>
      <h2>My Orders</h2>

      {orders.length === 0 && <p>No orders placed yet.</p>}

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        >
          <h4>Order ID: {order.id}</h4>
          <p>Date: {order.date}</p>

          {order.items.map((item) => (
            <p key={item.id}>
              {item.name} × {item.quantity}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Orders;