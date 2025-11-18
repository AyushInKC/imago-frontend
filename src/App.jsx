import React from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/navbar'
import Home from './pages/homepage'
import Upload from './pages/upload'
import RedirectToUpload from './pages/redirectToUpload'

function InnerApp() {
  const location = useLocation()
  const hideNavbar = location.pathname === '/upload' || location.pathname === '/to-upload' || location.pathname === '/to-upload' // keep navbar hidden for splash/upload
  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/to-upload" element={<RedirectToUpload />} />
        <Route path="/upload" element={<Upload />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <InnerApp />
    </BrowserRouter>
  )
}
