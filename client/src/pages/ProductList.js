import React, { useState, useEffect } from "react";

const ProductList = ({ category }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const filtered = products.filter((p) => p.category === category);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">{category}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.length > 0 ? (
          filtered.map((product) => (
            <div
              key={product.id}
              className="border p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-gray-600">{product.category}</p>
              <p className="font-bold mt-2">₹{product.price}</p>
              <button className="mt-3 px-3 py-1 bg-blue-600 text-white rounded">
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p>No products in this category.</p>
        )}
      </div>
    </div>
  );
};

export default ProductList;
