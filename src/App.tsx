import { useState } from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom";
import Header from './components/Header'
import Footer from './components/Footer'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Cart from './pages/Cart';
import Home from './pages/home';
import Menu from './pages/menu';
import Checkout from './pages/Checkout';
import Undefined from './pages/Undefined';
//import Menu from './pages/Menu';

function App() {
  const [count, setCount] = useState(0)

  return (

    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-[#FFF8F4]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact" element={<div>contact</div>} />
          <Route path="/Checkout" element={<Checkout />} />

          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<Undefined />} />

        </Routes>
      </main>

      <Footer />
    </div>

  )
}

export default App