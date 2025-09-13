import React from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <header className="bg-red-600 text-white p-12 text-center">
        <h1 className="text-4xl font-bold">Welcome to Our Meat Store</h1>
        <p className="mt-4 text-lg">Fresh and high-quality meats delivered to your door</p>
      </header>
      <ProductList />
      <Footer />
    </div>
  );
};

export default App;
