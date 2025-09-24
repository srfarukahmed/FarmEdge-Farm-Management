import React from 'react'
import Navbar from '../components/Navbar'

export default function AdminPanel(){
  return <>
    <Navbar />
    <div className="container mt-8">
      <h2 className="text-2xl">Admin Panel</h2>
      <div className="bg-white p-4 rounded shadow mt-4">Admin features will be implemented here.</div>
    </div>
  </>
}
