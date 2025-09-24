import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function Navbar(){
  const { token, logout } = useAuth()
  const nav = useNavigate()
  return (
    <nav className="bg-white p-3 shadow-sm">
      <div className="container flex justify-between items-center">
        <div className="text-xl font-bold">FarmEdge</div>
        <div className="flex gap-3">
          <Link to="/">Home</Link>
          {token ? <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/batches">Batches</Link>
            <Link to="/expenses">Expenses</Link>
            <Link to="/revenues">Revenues</Link>
            <Link to="/profile">Profile</Link>
            <button onClick={()=>{logout(); nav('/login')}} className="text-sm">Logout</button>
          </> : <Link to="/login">Login</Link>}
        </div>
      </div>
    </nav>
  )
}
