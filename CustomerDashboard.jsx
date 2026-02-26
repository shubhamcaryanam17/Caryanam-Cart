import React from "react";
import { Link } from "react-router-dom";

const CustomerDashboard = () => {
  return (
    <div className="container">
      <h2>Customer Dashboard</h2>

      <div className="card">
        <h4>Browse Services</h4>
        <Link to="/services">
          <button>View Services</button>
        </Link>
      </div>

      <div className="card">
        <h4>My Cart</h4>
        <Link to="/cart">
          <button>Go to Cart</button>
        </Link>
      </div>

      <div className="card">
        <h4>My Orders</h4>
        <Link to="/orders">
          <button>View Orders</button>
        </Link>
      </div>
    </div>
  );
};

export default CustomerDashboard;