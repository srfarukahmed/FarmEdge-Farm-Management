import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { listRevenues, createRevenue } from '../services/revenueService'
import { listBatches } from '../services/batchService'

export default function Revenues(){
  const [revs, setRevs] = useState([])
  const [batches, setBatches] = useState([])
  const [payload, setPayload] = useState({ sell_type: 'Broiler', date: '', unit_price: 0, quantity_piece: 0, batch_id: '' })

  useEffect(()=>{ load() }, [])
  const load = async () => {
    const be = await listBatches(); setBatches(be.data)
    const r = await listRevenues(); setRevs(r.data)
  }
  const submit = async (e) => {
    e.preventDefault()
    const body = { ...payload, total_price: payload.unit_price * payload.quantity_piece }
    await createRevenue(body)
    load()
  }

  return <>
    <Navbar />
    <div className="container mt-6">
      <h2 className="text-2xl">Revenues</h2>
      <form onSubmit={submit} className="bg-white p-4 rounded shadow mt-4 grid grid-cols-2 gap-3">
        <select value={payload.batch_id} onChange={e=>setPayload({...payload, batch_id: e.target.value})}>
          <option value="">Select batch</option>
          {batches.map(b=> <option value={b.id} key={b.id}>{b.batch_name}</option>)}
        </select>
        <input placeholder="Sell Type" value={payload.sell_type} onChange={e=>setPayload({...payload, sell_type: e.target.value})} />
        <input type="date" value={payload.date} onChange={e=>setPayload({...payload, date: e.target.value})} />
        <input type="number" placeholder="Quantity" value={payload.quantity_piece} onChange={e=>setPayload({...payload, quantity_piece: parseInt(e.target.value || 0)})} />
        <input type="number" placeholder="Unit price" value={payload.unit_price} onChange={e=>setPayload({...payload, unit_price: parseFloat(e.target.value || 0)})} />
        <button className="col-span-2 bg-indigo-600 text-white px-4 py-2 rounded">Add Revenue</button>
      </form>

      <div className="mt-6">
        {revs.map(r => (
          <div key={r.id} className="bg-white p-3 rounded shadow mb-2">
            <div>{r.sell_type} - {r.total_price}</div>
            <div className="text-sm text-slate-600">Batch: {r.batch?.batch_name || 'N/A'}</div>
          </div>
        ))}
      </div>
    </div>
  </>
}
