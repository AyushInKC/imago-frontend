import React, { useState } from 'react'
import logo from '../assets/logo.png'
import { useNavigate } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const current = typeof window !== 'undefined' ? `${window.location.pathname}${window.location.hash || ''}` : '/'

  const links = [
    { href: '/', label: 'Home' },
    { href: '/#about', label: 'About' },
    { href: '/#features', label: 'Features' },
    { href: '/#team', label: 'Team' },
    { href: '/#contact', label: 'Contact' },
  ]

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Name - bigger and wider */}
            <a href="/" className="flex items-center gap-5">
              <img
                src={logo}
                alt="Imago logo"
                className="h-16 w-20 object-contain" // Increased height and width for bigger/wider logo
              />
              <span className="font-extrabold text-3xl md:text-4xl text-gray-800 tracking-tight">
                IMAGO
              </span>
            </a>

            <ul className="hidden md:flex items-center gap-6">
              {links.map(l => {
                const isActive = current === l.href || (l.href === '/' && current === '/')
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className={`px-3 py-2 rounded-md transition-colors duration-150 ${
                        isActive ? 'text-blue-600 font-semibold border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {l.label}
                    </a>
                  </li>
                )
              })}
              <li>
                <button
                  onClick={() => navigate('/to-upload')}
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition font-semibold text-base"
                >
                  Get Started
                </button>
              </li>
            </ul>

            <div className="md:hidden">
              <button
                type="button"
                onClick={() => setOpen(v => !v)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-blue-600 focus:outline-none"
                aria-controls="mobile-menu"
                aria-expanded={open}
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  {open ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* spacer so fixed navbar doesn't cover page content */}
      <div className="h-20 md:h-20" />

      {/* Full-screen mobile menu overlay */}
      {open && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <a href="/" className="flex items-center gap-5" onClick={() => setOpen(false)}>
              <img
                src={logo}
                alt="Imago logo"
                className="h-16 w-20 object-contain" // Increased for mobile menu too
              />
              <span className="font-extrabold text-3xl text-gray-800 tracking-tight">
                IMAGO
              </span>
            </a>
            <button
              onClick={() => setOpen(false)}
              className="p-2 rounded-md text-gray-600 hover:text-blue-600 focus:outline-none"
              aria-label="Close menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-2xl font-medium text-gray-800 hover:text-blue-600 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="px-6 py-6 border-t text-center text-sm text-gray-600">
            © 2025 IMAGO
          </div>
        </div>
      )}
    </>
  )
}