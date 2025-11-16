import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Hero from './pages/Hero'
import Realisations from './pages/Realisations'
import Contact from './pages/Contact'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/realisations" element={<Realisations />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

