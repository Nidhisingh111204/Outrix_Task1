import React from "react";
import perfumeBg from "../assets/perfumeBg.jpg";
import ProductCard from "../components/ProductCard";
import Dior from "../assets/Dior.jpg";
import Chanel from "../assets/Chanel.jpg";
import Gucci from "../assets/Gucci.jpg";
import Versace from "../assets/Versace Eros.jpg";

const Perfume = () => {
  const perfumeStyle = {
    backgroundImage: `url(${perfumeBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    padding: "40px",
    color: "white",
    textAlign: "center"
  };

  const products = [
    { id: 1, name: "Dior Sauvage", price: 5999, image: Dior },
    { id: 2, name: "Chanel No.5", price: 7999, image: Chanel },
    { id: 3, name: "Gucci Bloom", price: 6999, image:  Gucci},
    { id: 4, name: "Versace Eros", price: 5499, image: Versace}
  ];

  return (
    <div style={perfumeStyle}>
      <h1>Perfume Collection</h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {products.map(p => <ProductCard key={p.id} {...p} />)}
      </div>
    </div>
  );
};

export default Perfume;
