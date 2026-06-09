import  { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Header from "./components/Header";
import Banner from "./components/Banner";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      if (prev.find((item) => item.id === product.id)) return prev;
      return [...prev, product];
    });
  };

  return (
    <div className="App">
      <Header cartCount={cartItems.length} />
      <Banner />
      <ProductList cartItems={cartItems} onAddToCart={handleAddToCart} />
      <Footer />
    </div>
  );
}

export default App;