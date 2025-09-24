import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { login as apiLogin } from '../services/authService'
import useAuth from '../hooks/useAuth'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const nav = useNavigate()
  const submit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await apiLogin({ email, password })
      login(data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      nav('/dashboard')
    } catch(err) {
      alert(err?.response?.data?.message || 'Login failed')
    }
  }
  return <>
    <Navbar />
    <div className="container mt-10 max-w-md">
      <h2 className="text-2xl mb-4">Login</h2>
      <form onSubmit={submit} className="bg-white p-6 rounded shadow">
        <label className="block">Email<input value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 border mt-1" /></label>
        <label className="block mt-3">Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 border mt-1" /></label>
        <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  </>
}
