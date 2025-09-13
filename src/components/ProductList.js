import React from "react";
import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Beef Steak",
    description: "High-quality beef steak, perfect for grilling.",
    price: 20,
    image: "/assets/steak.jpg", // Replace with an actual image path
  },
  {
    id: 2,
    name: "Chicken Breast",
    description: "Fresh chicken breast, ideal for healthy meals.",
    price: 15,
    image: "/assets/chicken.jpg", // Replace with an actual image path
  },
  // Add more products here
];

const ProductList = () => {
  return (
    <div id="products" className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
