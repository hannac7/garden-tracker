import React, { useState, useEffect } from 'react'

export default function PlantForm({initial, onSubmit, onDelete}){
  const [form, setForm] = useState(initial || {
    name:'',
    species:'',
    waterSchedule:'',
    sunlight:'',
    soil:'',
    bloomTime:'',
  })

  useEffect(()=>{ setForm(initial || {
    name:'', species:'', waterSchedule:'', sunlight:'', soil:'', bloomTime:''
  })}, [initial])

  function update(k, v){ setForm(s => ({...s, [k]: v})) }

  function handleSubmit(e){
    e.preventDefault()
    onSubmit?.(form)
  }

  const Field = ({label, name, type='text', placeholder=''}) => (
    <label className="grid gap-1 text-sm">
      <span className="font-medium">{label}</span>
      <input
        type={type}
        value={form[name] ?? ''}
        placeholder={placeholder}
        onChange={e=>update(name, e.target.value)}
        className="rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-fern/60"
      />
    </label>
  )

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Name" name="name" placeholder="ex. Daisy" />
        <Field label="Species" name="species" placeholder="ex. Bellis perennis" />
        <Field label="Water schedule" name="waterSchedule" placeholder="ex. 2x/week" />
        <Field label="Sunlight" name="sunlight" placeholder="ex. Full sun / Partial shade" />
        <Field label="Soil" name="soil" placeholder="ex. Loamy, well-drained" />
        <Field label="Bloom time" name="bloomTime" placeholder="ex. May–July" />
      </div>

      <div className="flex justify-between items-center pt-2">
        <button type="button" onClick={onDelete} className="text-sm text-red-600 hover:underline">
          Delete plant
        </button>
        <button type="submit" className="rounded-full bg-fern text-white px-4 py-2 text-sm">
          Save Plant
        </button>
      </div>
    </form>
  )
}