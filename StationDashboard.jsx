import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const StationDashboard = () => {
  const { orders, updateOrderStatus } = useContext(CartContext);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Service Station Dashboard</h2>

      {orders.map((order) => (
        <div key={order.id} style={{ border: "1px solid #ddd", padding: "15px", marginBottom: "10px" }}>
          <h4>Order ID: {order.id}</h4>
          <p>Status: {order.status}</p>

          {order.status === "Pending" && (
            <button onClick={() => updateOrderStatus(order.id, "Approved")}>
              Approve
            </button>
          )}

          {order.status === "Approved" && (
            <button onClick={() => updateOrderStatus(order.id, "Completed")}>
              Mark Completed
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default StationDashboard;