import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  return (
    <nav style={styles.nav}>
      <h2 style={{ color: "white" }}>Caryanam</h2>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>

        {user?.role === "CUSTOMER" && (
          <>
            <Link to="/services" style={styles.link}>Services</Link>
            <Link to="/cart" style={styles.link}>
              Cart ({cart.length})
            </Link>
            <Link to="/orders" style={styles.link}>Orders</Link>
            <Link to="/customer" style={styles.link}>Dashboard</Link>
          </>
        )}

        {user?.role === "SERVICE_STATION" && (
          <Link to="/station" style={styles.link}>
            Station Dashboard
          </Link>
        )}

        {!user ? (
          <Link to="/login" style={styles.link}>Login</Link>
        ) : (
          <button onClick={logout} style={styles.button}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#222",
    padding: "10px 20px",
  },
  links: {
    display: "flex",
    gap: "15px",
  },
  link: {
    color: "white",
    textDecoration: "none",
  },
  button: {
    background: "red",
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
  },
};

export default Navbar;