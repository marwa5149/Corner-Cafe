import { Routes, Route } from 'react-router'
import Confirmation from './pages/Confirmation'

function App() {
  return (
       
    <Routes>
      <Route path="/confirmation" element={<Confirmation />} />
    </Routes>

  )
}

export default App