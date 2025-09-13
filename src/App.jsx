// src/App.jsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import DSS from './pages/Dss'
import InteractiveMap from './pages/InteractiveMap'
import FRALandingPage from './pages/FRA'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dss" element={<DSS />} />
        <Route path="/ai" element={<FRALandingPage />} />
      </Routes>
    </Router>
  )
}

export default App
