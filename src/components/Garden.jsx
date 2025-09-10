import React, { useCallback, useMemo, useRef, useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { uid } from '../utils/id.js'
import Modal from './Modal.jsx'
import PlantForm from './PlantForm.jsx'
import PlantMarker from './PlantMarker.jsx'

export default function Garden(){
  const containerRef = useRef(null)
  const [plants, setPlants] = useLocalStorage('garden:plants', [])
  const [activeId, setActiveId] = useState(null)
  const activePlant = useMemo(()=> plants.find(p=>p.id===activeId), [plants, activeId])


  const handleMove = useCallback((id) => (dx, dy) => {
    const el = containerRef.current
    if(!el) return
    const rect = el.getBoundingClientRect()
    setPlants(ps => ps.map(p => {
      if(p.id !== id) return p
      const nx = p.xPct + dx / rect.width
      const ny = p.yPct + dy / rect.height
      return { ...p, xPct: Math.min(1, Math.max(0, nx)), yPct: Math.min(1, Math.max(0, ny)) }
    }))
  }, [setPlants])

  function handleContainerClick(e){
    if(e.target !== e.currentTarget) return
    const rect = e.currentTarget.getBoundingClientRect()
    const xPct = (e.clientX - rect.left) / rect.width
    const yPct = (e.clientY - rect.top) / rect.height
    const np = {
      id: uid(),
      xPct, yPct,
      name:'',
      species:'',
      waterSchedule:'',
      sunlight:'',
      soil:'',
      bloomTime:'',
    }
    setPlants(prev => [...prev, np])
    setActiveId(np.id)
  }

  function updateActive(data){
    setPlants(ps => ps.map(p => p.id===activeId ? {...p, ...data} : p))
    setActiveId(null)
  }

  function deleteActive(){
    setPlants(ps => ps.filter(p => p.id !== activeId))
    setActiveId(null)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 pb-10">
      <div className="flex items-center justify-between py-4">
        <h1 className="text-2xl font-semibold">Your garden map</h1>
        <a href="/garden-placeholder.png" target="_blank" rel="noreferrer" className="text-sm underline text-slate-600">
          Use a custom image later
        </a>
      </div>

      <div
        ref={containerRef}
        onClick={handleContainerClick}
        className="relative w-full aspect-[16/10] bg-[url('/garden-placeholder.png')] bg-cover bg-center rounded-2xl shadow-inner border overflow-hidden"
      >
      
        {plants.length === 0 && (
          <div className="absolute inset-0 grid place-items-center pointer-events-none">
            <div className="bg-white/80 rounded-xl px-4 py-2 text-sm shadow">
              Click anywhere to add your first plant
            </div>
          </div>
        )}

        {plants.map(p => (
          <PlantMarker
            key={p.id}
            plant={p}
            onMove={handleMove(p.id)}
            onClick={() => setActiveId(p.id)}
          />
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-2 gap-4">
        <div className="rounded-xl border p-4 bg-white/70">
          <h2 className="font-semibold mb-2">All plants ({plants.length})</h2>
          <ul className="text-sm max-h-64 overflow-auto space-y-2">
            {plants.map(p => (
              <li key={p.id} className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-medium">{p.name || 'Unnamed'}</div>
                  <div className="text-slate-600">{p.species}</div>
                </div>
                <button onClick={() => setActiveId(p.id)} className="rounded px-2 py-1 text-sm border hover:bg-slate-50">
                  Edit
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border p-4 bg-white/70">
          <h2 className="font-semibold mb-2">Tips</h2>
          <p className="text-sm text-slate-700">
            Drag plant icons to reposition them. Click a plant to edit its details.
            Your data is saved locally in your browser (no account needed).
          </p>
        </div>
      </div>

      <Modal open={!!activeId} onClose={() => setActiveId(null)} title="Plant details">
        {activePlant && (
          <PlantForm
            initial={activePlant}
            onSubmit={updateActive}
            onDelete={deleteActive}
          />
        )}
      </Modal>
    </div>
  )
}