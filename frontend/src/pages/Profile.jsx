import React from 'react'
import Navbar from '../components/Navbar'

export default function Profile(){
  const user = JSON.parse(localStorage.getItem('user')||'{}')
  return <>
    <Navbar />
    <div className="container mt-8">
      <h2 className="text-2xl">Profile</h2>
      <div className="bg-white p-4 rounded shadow mt-4">
        <div><strong>Name:</strong> {user.full_name}</div>
        <div><strong>Email:</strong> {user.email}</div>
      </div>
    </div>
  </>
}
