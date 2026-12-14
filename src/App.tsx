import { Routes, Route } from "react-router";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/home";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";

import Cart from "./pages/Cart";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Menu from "./pages/menu";
import Undefined from "./pages/Undefined";
import ContactUs from "./ContactUs";


import "./App.css";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-[#FFF8F4]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation" element={<Confirmation />} />

          <Route path="/cart" element={<Cart />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/contact" element={<ContactUs />} />

          <Route path="*" element={<Undefined />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;