import { Routes, Route } from 'react-router'
import Confirmation from './pages/Confirmation'
import Home from './pages/Home'

function App() {
  return (
       
    <Routes>
      <Route path="/"element={<Home/>}/>
      <Route path="/confirmation" element={<Confirmation />} />
    </Routes>

  )
}

export default App