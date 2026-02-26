import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Services from "./pages/Services";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import CustomerDashboard from "./pages/CustomerDashboard";
import StationDashboard from "./pages/StationDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />

          <Routes>
            <Route path="/" element={<Services />} />
            <Route path="/services" element={<Services />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/customer" element={<CustomerDashboard />} />
            <Route path="/station" element={<StationDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;