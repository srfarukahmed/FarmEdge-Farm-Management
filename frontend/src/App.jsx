import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Batches from './pages/Batches'
import Expenses from './pages/Expenses'
import Revenues from './pages/Revenues'
import Profile from './pages/Profile'
import AdminPanel from './pages/AdminPanel'
import useAuth from './hooks/useAuth'

function Protected({ children }) {
  const { token } = useAuth()
  if (!token) return <Navigate to="/login" />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
      <Route path="/batches" element={<Protected><Batches /></Protected>} />
      <Route path="/expenses" element={<Protected><Expenses /></Protected>} />
      <Route path="/revenues" element={<Protected><Revenues /></Protected>} />
      <Route path="/profile" element={<Protected><Profile /></Protected>} />
      <Route path="/admin" element={<Protected><AdminPanel /></Protected>} />
    </Routes>
  )
}
