import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import api from '../services/api'

export default function Dashboard(){
  const [summary, setSummary] = useState(null)
  useEffect(() => {
    api.get('/reports/summary').then(r => setSummary(r.data)).catch(()=>{})
  }, [])
  return <>
    <Navbar />
    <div className="container mt-8">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <div className="grid grid-cols-4 gap-4 mt-4">
        <div className="bg-white p-4 rounded shadow">Yearly Revenue<br/>{summary?.yearlyRevenue || 0}</div>
        <div className="bg-white p-4 rounded shadow">Yearly Expense<br/>{summary?.yearlyExpense || 0}</div>
        <div className="bg-white p-4 rounded shadow">Profit/Loss<br/>{summary?.profitLoss || 0}</div>
        <div className="bg-white p-4 rounded shadow">Chickens<br/>{summary?.chickens || 0}</div>
      </div>
    </div>
  </>
}
