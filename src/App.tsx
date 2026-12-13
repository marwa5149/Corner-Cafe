import { Routes, Route } from 'react-router'
import Confirmation from './pages/Confirmation'
import Home from './pages/Home'
<Route path="/confirmation" element={<Confirmation />} />
import Checkout from "./pages/Checkout";

function App() {
  return (
       
    <Routes>
      <Route path="/"element={<Home/>}/>
      <Route path="/confirmation" element={<Confirmation />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>

  )
}

export default App