import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ name, price, image }) => {
  const { addToCart } = useContext(CartContext);

  const cardStyle = {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "20px",
    margin: "15px",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    color: "black",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "transform 0.2s ease-in-out",
  };

  const imageStyle = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "8px",
  };

  const nameStyle = {
    marginTop: "12px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#333",
  };

  const priceStyle = {
    color: "red",   // 🔴 Price text is red
    fontWeight: "bold",
    fontSize: "18px",
    marginTop: "8px",
  };

  const buttonStyle = {
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "12px",
    fontWeight: "bold",
    fontSize: "15px",
    transition: "background 0.3s",
  };

  const handleMouseOver = (e) => {
    e.target.style.backgroundColor = "#cc0000"; // dark red hover
  };

  const handleMouseOut = (e) => {
    e.target.style.backgroundColor = "red";
  };

  return (
    <div
      style={cardStyle}
      onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img src={image} alt={name} style={imageStyle} />
      <h3 style={nameStyle}>{name}</h3>
      <p style={priceStyle}>₹{price}</p>
      <button
        style={buttonStyle}
        onClick={() => addToCart({ name, price, image })}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
