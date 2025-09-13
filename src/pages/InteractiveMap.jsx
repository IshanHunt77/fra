import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { sampleVillages, mapLayers } from './mockData';

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const InteractiveMap = () => {
  const [activeLayers, setActiveLayers] = useState(
    mapLayers.reduce((acc, layer) => ({
      ...acc,
      [layer.id]: layer.active
    }), {})
  );

  const toggleLayer = (layerId) => {
    setActiveLayers(prev => ({
      ...prev,
      [layerId]: !prev[layerId]
    }));
  };

  // Center of India for initial view
  const centerIndia = [20.5937, 78.9629];

  const getLayerCircles = (village, layerId) => {
    const baseRadius = 5000; // 5km base radius
    const offset = 0.05; // Small offset for multiple circles
    
    switch(layerId) {
      case 'agricultural':
        return (
          <Circle
            key={`${village.name}-agri`}
            center={[village.lat + offset, village.lng]}
            radius={baseRadius * 1.2}
            pathOptions={{ 
              color: '#4caf50', 
              fillColor: '#4caf50', 
              fillOpacity: 0.3,
              weight: 2 
            }}
          />
        );
      case 'forest':
        return (
          <Circle
            key={`${village.name}-forest`}
            center={[village.lat - offset, village.lng]}
            radius={baseRadius * 1.5}
            pathOptions={{ 
              color: '#2e7d32', 
              fillColor: '#2e7d32', 
              fillOpacity: 0.4,
              weight: 2 
            }}
          />
        );
      case 'water':
        return (
          <Circle
            key={`${village.name}-water`}
            center={[village.lat, village.lng + offset]}
            radius={baseRadius * 0.8}
            pathOptions={{ 
              color: '#1565c0', 
              fillColor: '#1565c0', 
              fillOpacity: 0.5,
              weight: 2 
            }}
          />
        );
      case 'settlements':
        return (
          <Circle
            key={`${village.name}-settlement`}
            center={[village.lat, village.lng - offset]}
            radius={baseRadius * 0.6}
            pathOptions={{ 
              color: '#f57c00', 
              fillColor: '#f57c00', 
              fillOpacity: 0.6,
              weight: 2 
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative">
      {/* Map Controls */}
      <div className="map-controls">
        {mapLayers.map(layer => (
          <button
            key={layer.id}
            className={`layer-toggle ${activeLayers[layer.id] ? 'active' : ''}`}
            onClick={() => toggleLayer(layer.id)}
            style={activeLayers[layer.id] ? { 
              backgroundColor: layer.color, 
              borderColor: layer.color,
              color: 'white'
            } : {}}
          >
            {layer.name}
          </button>
        ))}
      </div>

      {/* Map Container */}
      <div className="map-container">
        <MapContainer 
          center={centerIndia} 
          zoom={5} 
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {/* Village Markers */}
          {sampleVillages.map(village => (
            <Marker 
              key={village.name}
              position={[village.lat, village.lng]}
            >
              <Popup>
                <div className="text-sm">
                  <h3 className="font-semibold text-base mb-1">{village.name}</h3>
                  <p className="text-gray-600">{village.district}, {village.state}</p>
                  <div className="mt-2 space-y-1">
                    <p><strong>FRA Pattas:</strong> {village.fraPattas}</p>
                    <p><strong>Forest Cover:</strong> {village.forestCover}</p>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
          
          {/* Layer Circles */}
          {sampleVillages.map(village => 
            mapLayers.map(layer => 
              activeLayers[layer.id] ? getLayerCircles(village, layer.id) : null
            )
          )}
        </MapContainer>
      </div>

      {/* Map Legend */}
      <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg">
        <h4 className="font-semibold mb-2">Map Legend</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          {mapLayers.map(layer => (
            <div key={layer.id} className="flex items-center gap-2">
              <div 
                className="w-4 h-4 rounded"
                style={{ backgroundColor: layer.color }}
              ></div>
              <span>{layer.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;