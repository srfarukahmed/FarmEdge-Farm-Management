import { useState, useEffect } from 'react'

export default function useAuth() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  useEffect(() => { localStorage.setItem('token', token || '') }, [token])
  const login = (t) => setToken(t)
  const logout = () => { setToken(null); localStorage.removeItem('token') }
  return { token, login, logout }
}
