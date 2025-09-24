import React, { useState } from 'react'
import { register as apiRegister } from '../services/authService'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Register(){
  const [full_name, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      await apiRegister({ full_name, email, password })
      alert('Registered. Please log in.')
      nav('/login')
    } catch(err) {
      alert(err?.response?.data?.message || 'Register failed')
    }
  }

  return <>
    <Navbar />
    <div className="container mt-10 max-w-md">
      <h2 className="text-2xl mb-4">Register</h2>
      <form onSubmit={submit} className="bg-white p-6 rounded shadow">
        <label className="block">Full Name<input value={full_name} onChange={e=>setFullName(e.target.value)} className="w-full p-2 border mt-1" /></label>
        <label className="block mt-3">Email<input value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 border mt-1" /></label>
        <label className="block mt-3">Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 border mt-1" /></label>
        <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded">Register</button>
      </form>
    </div>
  </>
}
