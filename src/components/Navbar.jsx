import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const NavItem = ({to, children}) => (
  <NavLink to={to} className={({isActive}) =>
    'px-2 py-1 hover:underline ' + (isActive ? 'text-fern' : '')
  }>
    {children}
  </NavLink>
)

export default function Navbar(){
  return (
    <header className="py-4">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="font-semibold tracking-tight text-xl">
          Garden tracker.
        </Link>
        <nav className="space-x-6 text-sm">
          <NavItem to="/">About</NavItem>
          <NavItem to="/">Contact</NavItem>
          <NavItem to="/">Log in</NavItem>
        </nav>
      </div>
    </header>
  )
}