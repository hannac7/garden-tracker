import React, { useRef, useState, useEffect } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import PlantMarker from './PlantMarker'
import DetailsWindow from './DetailsWindow'
import PlantForm from './PlantForm'
import { Trash2, Undo2 } from 'lucide-react'


const clamp = (v) => Math.min(1, Math.max(0, v))

export default function Garden() {
  const containerRef = useRef(null)
  const [plants, setPlants] = useLocalStorage('garden:plants', [])
  const [activeId, setActiveId] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)
  const dragRef = useRef({ activeId: null, startX: 0, startY: 0, rect: null, moved: false })

    // Draw mode + scribbles for mapping your own garden (am storing in localStorage)
  const [scribbles, setScribbles] = useLocalStorage('garden:scribbles', [])
  const [currentStroke, setCurrentStroke] = useState(null)
  const [drawMode, setDrawMode] = useState(false)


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
    if (drawMode) return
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

    function deleteActive() {
    setPlants((ps) => ps.filter((p) => p.id !== activeId))
    setActiveId(null)
  }

  
  // logic for scribbles and drawing map woooo 
  function startStroke(e) {
    if (!drawMode || !containerRef.current) return
    e.preventDefault()
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setCurrentStroke([{ x, y }])
  }

  function moveStroke(e) {
    if (!drawMode || !currentStroke) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setCurrentStroke((s) => [...s, { x, y }])
  }

  function endStroke() {
    if (currentStroke && currentStroke.length > 1) {
      setScribbles((sc) => [...sc, currentStroke])
    }
    setCurrentStroke(null)
  }

  function undoLastStroke() {
    setScribbles((s) => s.slice(0, -1))
  }


  function clearScribbles() {
    setScribbles([])
  }


  const activePlant = plants.find((p) => p.id === activeId) || null

  return (
    <div className="max-w-6xl mx-auto px-4 pb-10">
      <div className="flex items-center justify-between py-4">
        <h1 className="text-2xl font-semibold">Your garden map.</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setDrawMode(!drawMode)}
            className={`px-3 py-1 rounded-lg text-sm border ${
              drawMode ? 'bg-sky text-plum hover:bg-sky-500' : 'bg-fern text-white hover:bg-fern/80'
            }`}
          >
            {drawMode ? 'Exit Draw Mode' : 'Draw Garden'}
          </button>
          <button
            onClick={undoLastStroke}
            disabled={scribbles.length === 0}
            className={`px-3 py-1 rounded-lg text-sm font-medium ${
              scribbles.length === 0
              ? 'bg-fern/40 text-white cursor-not-allowed'
              : 'bg-fern text-white hover:bg-fern/80'
              }`}
          >
            <Undo2 className='w-4 h-4' />
          </button>

          <button
            onClick={clearScribbles}
            disabled={scribbles.length === 0}
            className={`px-3 py-1 rounded-lg text-sm font-medium ${
              scribbles.length === 0
              ? 'bg-fern/40 text-white cursor-not-allowed'
              : 'bg-fern text-white hover:bg-fern/80'
            }`}
          >
            <Trash2 className='w-4 h-4' />
          </button>
        </div>
      </div>

      {/* Garden Map */}
      <div
        ref={containerRef}
        onClick={handleContainerClick}
        onMouseDown={startStroke}
        onMouseMove={moveStroke}
        onMouseUp={endStroke}
        className="relative w-full aspect-[16/10] bg-fern/30 rounded-2xl shadow-inner border overflow-hidden"
      >

       {/*  Scribbles overlay where you sketch maaaap */}
        <svg 
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox='0 0 100 100'
          preserveAspectRatio='none'>
          {scribbles.map((stroke, i) => (
            <path
              key={i}
              d={stroke
                .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x * 100},${p.y * 100}`)
                .join(' ')}
              stroke="black"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              strokeLinecap='round'
              strokeLinejoin='round'
              fill="none"
            />
          ))}
          {currentStroke && (
            <path
              d={currentStroke
                .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x * 100},${p.y * 100}`)
                .join(' ')}
              stroke="black"
              strokeWidth="2"
              fill="none"
            />
          )}
        </svg>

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
      <div className="mt-8 bg-sky/20 rounded-2x1 shadow-inner border overflow-hidden p-4">
        <h2 className="text-xl font-semibold mb-4 text-fern">Plants in your garden.</h2>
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

          <div className="py-10 flex justify-end">
            <div className="flex items-center gap-4">
              <img src="/garden-tracker-logo.svg" alt="Footer logo" className="w-10 h-10" />
              <div className="text-2xl font-semibold text-plum">Garden tracker.</div>
            </div>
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
