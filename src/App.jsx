import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 py-6">
        <div className="max-w-5xl mx-auto px-4 text-sm text-slate-600">
          © {new Date().getFullYear()} Garden tracker.
        </div>
      </footer>
    </div>
  )
}