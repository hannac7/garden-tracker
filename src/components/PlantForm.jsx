import React, { useEffect, useState } from 'react'


export default function PlantForm({ initial, onSubmit, onDelete }) {
  const [form, setForm] = useState({
    name: '',
    scientificName: '',
    waterSchedule: '',
    sunlight: '',
    soil: '',
    bloomTime: '',
  })

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name || '',
        scientificName: initial.scientificName || '',
        waterSchedule: initial.waterSchedule || '',
        sunlight: initial.sunlight || '',
        soil: initial.soil || '',
        bloomTime: initial.bloomTime || '',
      })
    }
  }, [initial])

  function update(k, v) {
    setForm((s) => ({ ...s, [k]: v }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit?.(form)
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="grid gap-1 text-sm">
          <span className="font-medium">Name</span>
          <input value={form.name} onChange={(e) => update('name', e.target.value)} name="name" placeholder="Name (ex. Purple coneflower)" className="rounded-lg border px-3 py-2" />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Scientific name</span>
          <input value={form.scientificName} onChange={(e) => update('scientificName', e.target.value)} name="scientificName" placeholder="Scientific name (ex. Echinacea purpurea)" className="rounded-lg border px-3 py-2" />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Water schedule</span>
          <input value={form.waterSchedule} onChange={(e) => update('waterSchedule', e.target.value)} name="waterSchedule" placeholder="Water schedule (ex. Once per week)" className="rounded-lg border px-3 py-2" />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Sunlight</span>
          <input value={form.sunlight} onChange={(e) => update('sunlight', e.target.value)} name="sunlight" placeholder="Sunlight (ex. Full sun)" className="rounded-lg border px-3 py-2" />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Soil</span>
          <input value={form.soil} onChange={(e) => update('soil', e.target.value)} name="soil" placeholder="Soil (ex. Loamy)" className="rounded-lg border px-3 py-2" />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Bloom time</span>
          <input value={form.bloomTime} onChange={(e) => update('bloomTime', e.target.value)} name="bloomTime" placeholder="Bloom time (ex. Spring)" className="rounded-lg border px-3 py-2" />
        </label>
      </div>

      <div className="flex justify-between items-center pt-2">
        <button type="button" onClick={onDelete} className="text-sm text-red-600">Delete plant</button>
        <button type="submit" className="rounded-full bg-fern text-white px-4 py-2 text-sm">Save</button>
      </div>
    </form>
  )
}
