// src/pages/cart.js
import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/cartbg.jpg";

const Cart = () => {
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const containerStyle = {
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    minHeight: "100vh",
    padding: "20px",
  };

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={containerStyle}>
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cartItems.map((item, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                  marginBottom: "15px",
                  padding: "10px",
                  background: "rgba(255,255,255,0.8)",
                  borderRadius: "8px",
                }}
              >
                {/* ✅ Product Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "5px" }}
                />

                {/* ✅ Product Details */}
                <div>
                  <p style={{ margin: 0, fontWeight: "bold" }}>{item.name}</p>
                  <p style={{ margin: 0, color: "red" }}>₹{item.price}</p>
                </div>
              </li>
            ))}
          </ul>

          <h3 style={{ color: "red" }}>Total: ₹{total}</h3>

          {/* ✅ Proceed to Checkout button */}
          <button
            onClick={() => navigate("/checkout")}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              background: "green",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
