import { useState } from 'react'
import './App.css'
//import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from './components/Header'

function App() {
  const [count, setCount] = useState(0)

  return (

    <div>
      <Header />
    </div>
  )
}

export default App