import React from "react";
import handbagsBg from "../assets/HandbagsBG.jpg";
import ProductCard from "../components/ProductCard";
import Tote from "../assets/tote.jpg";
import ChanelB from "../assets/Channelb.jpg";
import Guccib from "../assets/Guccib.jpg";
import Sling from "../assets/sling.jpg";


const Handbags = () => {
  const handbagsStyle = {
    backgroundImage: `url(${handbagsBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    padding: "40px",
    color: "white",
    textAlign: "center"
  };

  const products = [
    { id: 1, name: "Leather Tote", price: 2999, image: Tote },
    { id: 2, name: "Gucci Handbag", price: 9999, image:Guccib  },
    { id: 3, name: "Sling Bag", price: 1499, image: Sling},
    { id: 4, name: "Chanel Classic", price: 12999, image:ChanelB  }
  ];

  return (
    <div style={handbagsStyle}>
      <h1>Handbags Collection</h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {products.map(p => <ProductCard key={p.id} {...p} />)}
      </div>
    </div>
  );
};

export default Handbags;
