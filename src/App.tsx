import { Route, Routes } from 'react-router-dom'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { Home } from './pages/Home'
import { Profile } from './pages/Profile'
import { ProductDetail } from './pages/ProductDetail'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/cadastro" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/perfil" element={<Profile />} />
      <Route path="/produto/:id" element={<ProductDetail />} />
    </Routes>
  )
}

export default App
