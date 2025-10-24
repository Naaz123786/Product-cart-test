import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import CartPage from "./cartpage/CartPage"; 
import { products } from "./data/products";

const App = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const removeFromCart = (index) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  };

  const removeAllFromCart = () => {
    setCart([]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header cartCount={cart.length} />
        <Routes>
          <Route
            path="/"
            element={<ProductList products={products} addToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={
              <CartPage cart={cart} total={total} removeFromCart={removeFromCart} removeAllFromCart={removeAllFromCart} />
            }
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
