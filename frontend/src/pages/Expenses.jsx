import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { listExpenses, createExpense } from '../services/expenseService'
import { listBatches } from '../services/batchService'

export default function Expenses(){
  const [expenses, setExpenses] = useState([])
  const [batches, setBatches] = useState([])
  const [payload, setPayload] = useState({ category: 'Feed', date: '', unit_price: 0, quantity: 0, batch_id: '' })

  useEffect(()=>{ load() }, [])
  const load = async () => {
    const be = await listBatches(); setBatches(be.data)
    const ex = await listExpenses(); setExpenses(ex.data)
  }
  const submit = async (e) => {
    e.preventDefault()
    const body = { ...payload, total_price: payload.unit_price * payload.quantity }
    await createExpense(body)
    setPayload({ category: 'Feed', date: '', unit_price: 0, quantity: 0, batch_id: '' })
    load()
  }

  return <>
    <Navbar />
    <div className="container mt-6">
      <h2 className="text-2xl">Expenses</h2>
      <form onSubmit={submit} className="bg-white p-4 rounded shadow mt-4 grid grid-cols-2 gap-3">
        <select value={payload.batch_id} onChange={e=>setPayload({...payload, batch_id: e.target.value})}>
          <option value="">Select batch</option>
          {batches.map(b=> <option value={b.id} key={b.id}>{b.batch_name}</option>)}
        </select>
        <input placeholder="Category" value={payload.category} onChange={e=>setPayload({...payload, category: e.target.value})} />
        <input type="date" value={payload.date} onChange={e=>setPayload({...payload, date: e.target.value})} />
        <input type="number" placeholder="Quantity" value={payload.quantity} onChange={e=>setPayload({...payload, quantity: parseFloat(e.target.value || 0)})} />
        <input type="number" placeholder="Unit price" value={payload.unit_price} onChange={e=>setPayload({...payload, unit_price: parseFloat(e.target.value || 0)})} />
        <button className="col-span-2 bg-indigo-600 text-white px-4 py-2 rounded">Add Expense</button>
      </form>

      <div className="mt-6">
        {expenses.map(e => (
          <div key={e.id} className="bg-white p-3 rounded shadow mb-2">
            <div>{e.category} - {e.total_price}</div>
            <div className="text-sm text-slate-600">Batch: {e.batch?.batch_name || 'N/A'}</div>
          </div>
        ))}
      </div>
    </div>
  </>
}
