import React from "react";
import "./App.css";
import ProductList from "./pages/ProductList";
import ShoppingCart from "./pages/ShoppingCart";
export default function App() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Shopping Cart</h1>
      </div>
      <div className="row">
        {/* ProducList */}
        <ProductList></ProductList>
        {/* ShoppingCart */}
        <ShoppingCart></ShoppingCart>
      </div>
    </div>
  );
}
