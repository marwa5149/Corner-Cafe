import { useState } from 'react'
import './App.css'
//import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (

    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
      </main>
      <Footer />
    </div>
  )
}

export default App