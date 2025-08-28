// src/components/Header.js
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Header = () => {
  const { cartItems } = useContext(CartContext);

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: "#fff",
        borderBottom: "1px solid #ddd",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* 🔹 Left Side Navigation */}
      <nav>
        <Link
          to="/"
          style={{ textDecoration: "none", color: "black", fontWeight: "bold" }}
        >
          Home
        </Link>
      </nav>

      {/* 🔹 Right Side Cart */}
      <div>
        <Link
          to="/cart"
          style={{
            padding: "8px 16px",
            backgroundColor: "brown",
            color: "white",
            border: "none",
            borderRadius: "5px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            textDecoration: "none",
          }}
        >
          🛒 Go to Cart ({cartItems.length})
        </Link>
      </div>
    </header>
  );
};

export default Header;
