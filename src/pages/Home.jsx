import React, { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { GeoSearchControl, OpenStreetMapProvider } from 'leaflet-geosearch'
import 'leaflet-geosearch/dist/geosearch.css'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { useNavigate } from 'react-router-dom'

// 🔹 Custom cool marker
const coolMarker = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2776/2776067.png", // nice red pin
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -35],
  shadowUrl: markerShadow,
  shadowSize: [41, 41],
  shadowAnchor: [12, 41],
})

// Fix default icon URLs so markers display correctly with Vite
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: markerIcon2x,
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
// })

// 🔹 Custom Search Control component
const SearchField = () => {
  const map = useMap()

  useEffect(() => {
    const provider = new OpenStreetMapProvider()

    const searchControl = new GeoSearchControl({
      provider: provider,
      style: 'bar',
      showMarker: true,
      showPopup: true,
      autoClose: true,
      retainZoomLevel: false,
      animateZoom: true,
      keepResult: true,
      searchLabel: 'Enter place name...',
    })

    map.addControl(searchControl)
    return () => map.removeControl(searchControl)
  }, [map])

  return null
}

const Home = () => {
  const navigate = useNavigate();
  const handleNavigate = ()=>{
    navigate("/dss");
  }
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="nav-brand">
            <div className="logo">
              <div className="emblem"></div>
              <span>
                Ministry of Tribal Affairs
                <br />
                Government of India
              </span>
            </div>
          </div>
          <nav className="nav">
            <a href="#" className="nav-link active">Home</a>
            <a href="#" className="nav-link">About</a>
            <a href="#" className="nav-link">Features</a>
            <a href="#" className="nav-link">Dashboard</a>
            <a href="#" className="nav-link">Resources</a>
            <a href="#" className="nav-link">Contact</a>
          </nav>
          <div className="user-icon">
            <div className="avatar"></div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>FRA Atlas & WebGIS Decision Support System</h1>
          <p>
            Empowering forest rights management through AI and geospatial
            intelligence
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Explore Dashboard</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
          <div className="scroll-indicator">
            <span>Scroll</span>
            <div className="scroll-arrow">↓</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Key Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon ai-icon"></div>
              <h3>AI Powered Analysis</h3>
              <p>Automated insights for faster claim processing</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon mapping-icon"></div>
              <h3>Geospatial Mapping</h3>
              <p>Interactive visualization for planning</p>
            </div>
            <div className="feature-card" onClick={handleNavigate}>
              <div className="feature-icon tools-icon"></div>
              <h3>Decision Support Tools</h3>
              <p>Data-driven recommendations for governance</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon data-icon"></div>
              <h3>Real-time Data Visualization</h3>
              <p>
                View survey demographics for research and impact instantly
              </p>
            </div>
          </div>
        </div>
      </section>

            {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2>Interactive Map</h2>
          <MapContainer
            center={[20.5937, 78.9629]} // India center
            zoom={5}
            scrollWheelZoom={true}
            style={{ height: '400px', width: '100%', borderRadius: '12px' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            <SearchField />

            <Marker position={[20.5937, 78.9629]} icon={coolMarker}>
  <Popup>Cool custom marker 😎 — India center</Popup>
</Marker>
          </MapContainer>
        </div>
      </section>

      {/* Stats Section */}
<section className="stats">
  <div className="container">
    <h2 className="stats-title">Stats / Impact</h2>
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-icon tree-icon"></div>
        <h3 className="stat-number">10,000+</h3>
        <p className="stat-label">Forest Areas Mapped</p>
      </div>
      <div className="stat-card">
        <div className="stat-icon community-icon"></div>
        <h3 className="stat-number">500+</h3>
        <p className="stat-label">Communities Supported</p>
      </div>
      <div className="stat-card">
        <div className="stat-icon claims-icon"></div>
        <h3 className="stat-number">30+</h3>
        <p className="stat-label">Claims Processed</p>
      </div>
      <div className="stat-card">
        <div className="stat-icon clock-icon"></div>
        <h3 className="stat-number">95%</h3>
        <p className="stat-label">Faster Decision Making</p>
      </div>
    </div>
  </div>
</section>


      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2>Ready to transform forest rights management?</h2>
          <button className="btn btn-primary btn-large">
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  )
}

export default Home

