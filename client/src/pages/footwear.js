import React from "react";
import shoesBg from "../assets/shoesBG.jpg";
import ProductCard from "../components/ProductCard";
import Nike from "../assets/nike.jpg";
import Adidas from "../assets/adidas.jpg";
import Puma from "../assets/puma.jpg";
import FormalShoes from "../assets/formal.jpg";

const Shoes = () => {
  const shoesStyle = {
    backgroundImage: `url(${shoesBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    padding: "40px",
    color: "white",
    textAlign: "center"
  };

  const products = [
    { id: 1, name: "Nike Air Max", price: 5999, image: Nike },
    { id: 2, name: "Adidas Superstar", price: 4999, image: Adidas  },
    { id: 3, name: "Puma Sneakers", price: 3999, image: Puma },
    { id: 4, name: "Formal Shoes", price: 3499, image: FormalShoes }
  ];

  return (
    <div style={shoesStyle}>
      <h1>Shoes Collection</h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {products.map(p => <ProductCard key={p.id} {...p} />)}
      </div>
    </div>
  );
};

export default Shoes;
