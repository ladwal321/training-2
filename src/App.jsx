import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Equipments from "./components/Equipments/Equipments";
import Banner from "./components/Banner/Banner";
import TabComp from "./components/Tab/TabComp";
import Programs from "./components/Programs/Programs";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Login from "./components/Login/Login";
import Contact from "./components/Contact/Contact";
import BgImage from "./assets/bg.png";
import Img1 from "./assets/2.png";
import Img2 from "./assets/3.png";

const BannerData = {
  image: Img1,
  title: "The Importance Of Taking Care Of Yourself",
  subtitle:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
  link: "#",
};

const Banner2Data = {
  image: Img2,
  title: "Stay Motivated, Stay Healthy",
  subtitle:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
  link: "#",
};

const HomePage = ({ cart, addToCart, removeFromCart }) => (
  <div className="overflow-x-hidden font-playfair">
    <div
      className="relative"
      style={{
        backgroundImage: `url(${BgImage})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <Navbar cart={cart} removeFromCart={removeFromCart} />
      <Hero />
    </div>
    <Equipments cart={cart} addToCart={addToCart} />
    <Banner {...BannerData} />
    <TabComp addToCart={addToCart} />
    <Programs addToCart={addToCart} />
    <Banner {...Banner2Data} />
    <Testimonials />
    <Footer />
  </div>
);

const App = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => setCart((prev) => [...prev, item]);
  const removeFromCart = (index) =>
    setCart((prev) => prev.filter((_, i) => i !== index));

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default App;
