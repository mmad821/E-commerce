
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import products from "./prodocts.json";
import { Link, Route, Routes, useNavigate } from "react-router-dom";

import ProductCard from "./components/ProductCard";
import ShopingCart from "./components/ShopingCart";

function Home({ cart, setCart }) {
  const navigate = useNavigate();
  
const addToCart = (product) => {
  setCart((prevCart) => [...prevCart, product]);

  toast.success("✅ به سبد خرید اضافه شد");
};

  return (
    <div>
      <div className="flex justify-center">
        <Link to="/shopingcart">
          <img
            src="/image/shopping-cart-svgrepo-com.svg"
            className="w-[50px]"
          />
        </Link>
      </div>

      <div className="flex justify-center">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>


      <ToastContainer
  position="top-center"
  autoClose={2000}
  hideProgressBar={false}
/>


    </div>
  );
}

function Tamrin() {
  const [cart, setCart] = useState([]);

  return (
    <Routes>
      <Route
        path="/"
        element={<Home cart={cart} setCart={setCart} />}
      />

      <Route
        path="/shopingcart"
        element={<ShopingCart cart={cart} />}
      />
    </Routes>
  );
}

export default Tamrin;