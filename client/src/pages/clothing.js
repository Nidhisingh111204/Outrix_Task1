import React, { useState } from "react";
import clothingBg from "../assets/clothingBG.jpg";
import ProductCard from "../components/ProductCard";

// ✅ Import product images
import DenimJacket from "../assets/Denimjacket.jpg";
import Dress from "../assets/Dress.jpg";
import Tshirt from "../assets/Tshirt.jpg";
import Shirt from "../assets/shirt.jpg";

const Clothing = () => {
  const clothingStyle = {
    backgroundImage: `url(${clothingBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    padding: "40px",
    color: "white",
    textAlign: "center"
  };

  // ✅ Original product list
  const allProducts = [
    { id: 1, name: "Denim Jacket", price: 1499, category: "Jackets", image: DenimJacket },
    { id: 2, name: "Summer Dress", price: 999, category: "Dresses", image: Dress },
    { id: 3, name: "Casual T-Shirt", price: 499, category: "T-Shirts", image: Tshirt },
    { id: 4, name: "Formal Shirt", price: 799, category: "Shirts", image: Shirt }
  ];

  const [products, setProducts] = useState(allProducts);
  const [sort, setSort] = useState("");
  const [filter, setFilter] = useState("All");

  // ✅ Handle Sorting
  const handleSort = (value) => {
    setSort(value);
    let sortedProducts = [...products];
    if (value === "low-high") {
      sortedProducts.sort((a, b) => a.price - b.price);
    } else if (value === "high-low") {
      sortedProducts.sort((a, b) => b.price - a.price);
    }
    setProducts(sortedProducts);
  };

  // ✅ Handle Filtering
  const handleFilter = (category) => {
    setFilter(category);
    if (category === "All") {
      setProducts(allProducts);
    } else {
      setProducts(allProducts.filter((p) => p.category === category));
    }
  };

  return (
    <div style={clothingStyle}>
      <h1>Clothing Collection</h1>

      {/* ✅ Filter & Sort Controls */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ marginRight: "10px" }}>Filter by Category: </label>
        <select value={filter} onChange={(e) => handleFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Jackets">Jackets</option>
          <option value="Dresses">Dresses</option>
          <option value="T-Shirts">T-Shirts</option>
          <option value="Shirts">Shirts</option>
        </select>

        <label style={{ margin: "0 10px" }}>Sort by Price: </label>
        <select value={sort} onChange={(e) => handleSort(e.target.value)}>
          <option value="">Default</option>
          <option value="low-high">Low to High</option>
          <option value="high-low">High to Low</option>
        </select>
      </div>

      {/* ✅ Product Cards */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
};

export default Clothing;
