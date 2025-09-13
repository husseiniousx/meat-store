import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-red-600 p-4 text-white">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Meat Store</h1>
        <div>
          <a href="/" className="px-4 hover:text-gray-300">Home</a>
          <a href="#products" className="px-4 hover:text-gray-300">Products</a>
          <a href="#contact" className="px-4 hover:text-gray-300">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
