import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { listBatches, createBatch } from '../services/batchService'

export default function Batches(){
  const [batches, setBatches] = useState([])
  const [name, setName] = useState('')
  useEffect(()=>{ load() }, [])
  const load = async () => { const { data } = await listBatches(); setBatches(data) }
  const submit = async (e) => {
    e.preventDefault()
    await createBatch({ batch_name: name, start_date: new Date() })
    setName('')
    load()
  }
  return <>
    <Navbar />
    <div className="container mt-6">
      <h2 className="text-2xl">Batches</h2>
      <form onSubmit={submit} className="mt-4 flex gap-2">
        <input value={name} onChange={e=>setName(e.target.value)} className="p-2 border rounded" placeholder="Batch name"/>
        <button className="bg-indigo-600 text-white px-4 rounded">Create</button>
      </form>
      <div className="mt-4">
        {batches.map(b => (
          <div key={b.id} className="bg-white p-3 rounded shadow mb-2">
            <div className="font-semibold">{b.batch_name}</div>
            <div className="text-sm text-slate-600">Breed: {b.breed || '-'}</div>
          </div>
        ))}
      </div>
    </div>
  </>
}
