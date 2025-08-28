import React from "react";
import cosmeticsBg from "../assets/cosmeticsBG.jpg";
import ProductCard from "../components/ProductCard";
import lipstick from "../assets/lipstick.jpg";
import foundation from "../assets/foundation.jpg";
import eyeshadow from "../assets/eyeshadow.jpg";
import blush from "../assets/blush.jpg";

const Cosmetics = () => {
  const cosmeticsStyle = {
    backgroundImage: `url(${cosmeticsBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    padding: "40px",
    color: "white",
    textAlign: "center"
  };

  const products = [
    { id: 1, name: "Lipstick Set", price: 999, image: lipstick},
    { id: 2, name: "MAC Foundation", price: 2499, image: foundation},
    { id: 3, name: "Eyeshadow Palette", price: 1999, image: eyeshadow },
    { id: 4, name: "Blush Kit", price: 1299, image: blush}
  ];

  return (
    <div style={cosmeticsStyle}>
      <h1>Cosmetics Collection</h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {products.map(p => <ProductCard key={p.id} {...p} />)}
      </div>
    </div>
  );
};

export default Cosmetics;
