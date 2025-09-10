import React, { useRef, useState, useEffect } from 'react'

function FlowerGlyph(){
  return (
    <svg viewBox="0 0 100 100" className="w-6 h-6" aria-hidden="true">
      <circle cx="50" cy="50" r="10" fill="#0f3b33"/>
      {[...Array(8)].map((_,i)=>{
        const angle = (i*45) * Math.PI/180
        const x = 50 + Math.cos(angle)*30
        const y = 50 + Math.sin(angle)*30
        return <ellipse key={i} cx={x} cy={y} rx="8" ry="18" transform={`rotate(${i*45} ${x} ${y})`} fill="#0f3b33" />
      })}
    </svg>
  )
}

export default function PlantMarker({plant, onMove, onClick}){
  const ref = useRef(null)
  const [dragging, setDragging] = useState(false)
  const start = useRef({x:0, y:0, left:0, top:0})

  useEffect(()=>{
    const el = ref.current
    if(!el) return

    const onPointerDown = (e) => {
      e.preventDefault()
      e.stopPropagation()
      el.setPointerCapture(e.pointerId)
      setDragging(true)
      start.current = { x: e.clientX, y: e.clientY }
    }

    const onPointerMove = (e) => {
      if(!dragging) return
      e.preventDefault()
      e.stopPropagation()
      const dx = e.clientX - start.current.x
      const dy = e.clientY - start.current.y
      onMove?.(dx, dy, {mode:'pixel-delta'})
    }

    const onPointerUp = (e) => {
      if(!dragging) {
        onClick?.()
        return
      }
      e.preventDefault()
      e.stopPropagation()
      setDragging(false)
      el.releasePointerCapture(e.pointerId)
    }

    el.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)

    return () => {
      el.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [dragging, onMove, onClick])

  return (
    <button
      ref={ref}
      className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1 bg-white shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-fern/50"
      style={{ left: `${plant.xPct*100}%`, top: `${plant.yPct*100}%` }}
      aria-label={plant.name || 'Plant marker'}
    >
      <FlowerGlyph />
      <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-xs bg-white/80 px-2 rounded opacity-0 group-hover:opacity-100 pointer-events-none shadow">
        {plant.name || 'Unnamed'}
      </span>
    </button>
  )
}