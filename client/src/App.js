// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ✅ Import Providers
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext"; 

// ✅ Import Components
import Header from "./components/Header"; 

// ✅ Import Pages
import Home from "./pages/home";
import Clothing from "./pages/clothing";
import Cosmetics from "./pages/cosmetics";
import Footwear from "./pages/footwear";
import Perfume from "./pages/perfume";
import Handbag from "./pages/Handbag";
import Cart from "./pages/cart"; // ✅ Use correct case
import Checkout from "./pages/Checkout"; 
import Success from "./pages/Success"; // ✅ New Success page

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          {/* 🔹 Header always visible */}
          <Header />  

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/clothing" element={<Clothing />} />
            <Route path="/cosmetics" element={<Cosmetics />} />
            <Route path="/footwear" element={<Footwear />} />
            <Route path="/perfume" element={<Perfume />} />
            <Route path="/Handbag" element={<Handbag />} /> {/* ✅ fixed route */}
            <Route path="/cart" element={<Cart />} />  
            <Route path="/checkout" element={<Checkout />} /> 
            <Route path="/success" element={<Success />} /> {/* ✅ Added success */}
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
