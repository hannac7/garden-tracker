import React from 'react'

export default function PlantMarker({ plant, onStartDrag, isHovered }) {
  return (
    <button
      type="button"
      onPointerDown={(e) => onStartDrag(plant.id, e)}
      className={`absolute -translate-x-1/2 -translate-y-1/2 p-0 bg-transparent border-0 ${
        isHovered ? 'scale-125' : ''
      } transition-transform duration-200`}
      style={{ left: `${plant.xPct * 100}%`, top: `${plant.yPct * 100}%` }}
      aria-label={plant.name || 'Plant marker'}
    >
      <img
        src="/garden-tracker-logo.svg"
        alt={plant.name || 'Plant'}
        className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
        draggable={false}
      />
    </button>
  )
}
