import React, { useRef, useState, useEffect } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import PlantMarker from './PlantMarker'
import DetailsWindow from './DetailsWindow'
import PlantForm from './PlantForm'

const clamp = (v) => Math.min(1, Math.max(0, v))

export default function Garden() {
  const containerRef = useRef(null)
  const [plants, setPlants] = useLocalStorage('garden:plants', [])
  const [activeId, setActiveId] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)
  const dragRef = useRef({ activeId: null, startX: 0, startY: 0, rect: null, moved: false })

  useEffect(() => {
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2)
  }

  function handleContainerClick(e) {
    if (!containerRef.current) return
    if (e.target !== containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const xPct = clamp((e.clientX - rect.left) / rect.width)
    const yPct = clamp((e.clientY - rect.top) / rect.height)
    const newPlant = {
      id: generateId(),
      xPct,
      yPct,
      name: '',
      scientificName: '',
      waterSchedule: '',
      sunlight: '',
      soil: '',
      bloomTime: '',
    }
    setPlants((p) => [...p, newPlant])
    setActiveId(newPlant.id)
  }

  function onStartDrag(id, e) {
    e.preventDefault()
    e.stopPropagation()
    const rect = containerRef.current.getBoundingClientRect()
    dragRef.current = {
      activeId: id,
      startX: e.clientX,
      startY: e.clientY,
      rect,
      moved: false,
    }
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
  }

  function onPointerMove(e) {
    const dr = dragRef.current
    if (!dr || !dr.activeId) return
    dr.moved = true
    const rect = dr.rect || containerRef.current.getBoundingClientRect()
    const xPct = clamp((e.clientX - rect.left) / rect.width)
    const yPct = clamp((e.clientY - rect.top) / rect.height)
    setPlants((ps) => ps.map((p) => (p.id === dr.activeId ? { ...p, xPct, yPct } : p)))
  }

  function onPointerUp(e) {
    const dr = dragRef.current
    if (!dr || !dr.activeId) return
    const moved = !!dr.moved
    const id = dr.activeId
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerup', onPointerUp)
    dragRef.current = { activeId: null, startX: 0, startY: 0, rect: null, moved: false }
    if (!moved) {
      setActiveId(id)
    }
  }

  function updateActive(data) {
    setPlants((ps) => ps.map((p) => (p.id === activeId ? { ...p, ...data } : p)))
    setActiveId(null)
  }

  function deleteActive() {
    setPlants((ps) => ps.filter((p) => p.id !== activeId))
    setActiveId(null)
  }

  const activePlant = plants.find((p) => p.id === activeId) || null

  return (
    <div className="max-w-6xl mx-auto px-4 pb-10">
      <div className="flex items-center justify-between py-4">
        <h1 className="text-2xl font-semibold">Your garden map.</h1>
      </div>

      {/* Garden Map */}
      <div
        ref={containerRef}
        onClick={handleContainerClick}
        className="relative w-full aspect-[16/10] bg-[url('/hero.jpg')] bg-cover bg-center rounded-2xl shadow-inner border overflow-hidden"
      >
        {plants.map((p) => (
          <PlantMarker
            key={p.id}
            plant={p}
            onStartDrag={onStartDrag}
            isHovered={hoveredId === p.id}
          />
        ))}

        {plants.length === 0 && (
          <div className="absolute inset-0 grid place-items-center pointer-events-none">
            <div className="bg-white/80 rounded-xl px-4 py-2 text-sm shadow">
              No plants added yet. Click anywhere to start planting!
            </div>
          </div>
        )}
      </div>

      {/* Plant List */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Plants in your garden.</h2>
        {plants.length === 0 ? (
          <p className="text-sm text-slate-600">No plants added yet.</p>
        ) : (
          <ul className="space-y-2">
            {plants.map((plant) => (
              <li
                key={plant.id}
                onClick={() => setActiveId(plant.id)}
                onMouseEnter={() => setHoveredId(plant.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`flex justify-between items-center p-2 border rounded-lg cursor-pointer ${
                  hoveredId === plant.id ? 'bg-fern/20' : 'hover:bg-fern/10'
                }`}
              >
                <span>{plant.name || 'Unnamed Plant'}</span>
                <div className="flex gap-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveId(plant.id) }}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setPlants((ps) => ps.filter((p) => p.id !== plant.id)) }}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        
      </div>

<div className="grid grid-cols-8">
            {[...'abcdefgh'].map((_,i)=>(
              <div key={i} className={"h-10 " + (i%2===0 ? "bg-sky" : "bg-fern")}></div>
            ))}
          </div>
          
      {/* Plant details pop up window */}
      <DetailsWindow open={!!activePlant} onClose={() => setActiveId(null)} title="Plant details">
        {activePlant && (
          <PlantForm initial={activePlant} onSubmit={updateActive} onDelete={deleteActive} />
        )}
      </DetailsWindow>
    </div>

    
  )
}
