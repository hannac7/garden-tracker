import React, { useEffect } from 'react'

export default function DetailsWindow({ open, onClose, children, title = '' }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose?.()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="absolute inset-0 grid place-items-center px-4">
        <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl" onClick={(e) => e.stopPropagation()}>
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <h3 className="font-semibold">{title}</h3>
            <button onClick={onClose} className="rounded px-2 py-1 text-sm">✕</button>
          </div>
          <div className="p-5">{children}</div>
        </div>
      </div>
    </div>
  )
}
