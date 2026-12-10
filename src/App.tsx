import { useState } from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom";
import Header from './components/Header'
import Footer from './components/Footer'
import PrivacyPolicy from './pages/PrivacyPolicy'

function App() {
  const [count, setCount] = useState(0)

  return (

    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-[#FFF8F4]">
        <Routes>
          <Route path="/" element={<div>Home Page</div>} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/menu" element={<div>Menu</div>} />
          <Route path="/contact" element={<div>contact</div>} />
          <Route path="/cart" element={<div>cart</div>} />


        </Routes>
      </main>

      <Footer />
    </div>

  )
}

export default App