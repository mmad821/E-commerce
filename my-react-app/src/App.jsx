import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "./components/Header";
// import Body from "./components/Body";
import ShopingCart from "./components/ShopingCart";
import ProductCard from "./components/ProductCard";
import MoreProductsMobail from "./components/MoreProductsMobail";
// import prodocts from "./prodocts.json";

// Swiper
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";
import MoreProductsConsole from "./MoreProductsConsole";
import MoreProductsBlototh from "./components/MoreProductsBlototh";
import MoreProductsBatry from "./components/MoreProductsBatry";
import MoreProductsJanbi from "./components/MoreProductsJanbi";
import MoreProductsHedphone from "./components/MoreProductsHedphone";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";


function App() {
  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
});
  const [search,setsearch]=useState("");
  const loaction = useLocation()

  useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

  const hideLayout = loaction.pathname === "/login" || loaction.pathname ==="/register"

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    toast.success("✅ به سبد خرید اضافه شد");
  };

  const removeFromCart = (id) => {
  setCart((prevCart) =>
    prevCart.filter((product) => product.id !== id)
  );

  toast.success("🗑️ محصول حذف شد");
};


  return (
    <>
     {!hideLayout && <Header search={search} setsearch={setsearch} />} 
    

      <Routes>

        

        <Route
          path="/"
          element={<Home addToCart={addToCart} search={search} />}
        />


        <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

        <Route
          path="/shopingcart"
          element={<ShopingCart cart={cart} removeFromCart={removeFromCart} />}
        />

        <Route
          path="/MoreProductsMobail"
          element={<MoreProductsMobail addToCart={addToCart} />}
        />

        <Route path="/MoreProductsConsole" element={<MoreProductsConsole addToCart={addToCart}/>}/>

        <Route path="/MoreProductsBlototh" element={<MoreProductsBlototh addToCart={addToCart}/>} />

        <Route path="/MoreProductsBatry" element={<MoreProductsBatry addToCart={addToCart}/>}/>

        <Route path="/MoreProductsJanbi"element={<MoreProductsJanbi addToCart={addToCart}/>}/>

        <Route path="/MoreProductsHedphone" element={<MoreProductsHedphone addToCart={addToCart}/>}/>

      </Routes>

      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
      />

           {!hideLayout && <Footer/>}
    </>
  );
}

export default App;