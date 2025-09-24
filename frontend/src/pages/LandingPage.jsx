import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function LandingPage(){
  return <>
    <Navbar />
    <div className="container mt-10">
      <h1 className="text-3xl font-bold">FarmEdge</h1>
      <p className="mt-4">Giving farmers an edge with analytics.</p>
      <div className="mt-6">
        <Link to="/register" className="px-4 py-2 bg-indigo-600 text-white rounded">Get Started</Link>
      </div>
    </div>
  </>
}
