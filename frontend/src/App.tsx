import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Products from './pages/Products'
import Cart from './pages/Cart'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow p-4">
        <div className="container mx-auto flex justify-between">
          <Link to="/" className="font-bold">Dist</Link>
          <nav className="space-x-4">
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/auth/login">Login</Link>
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/auth/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  )
}
