import React from 'react';
import { Leaf, Users, MapPin, BarChart3, Shield, Globe, Zap, Target, Link, Database, Clock, Search } from 'lucide-react';
import InteractiveMap from './InteractiveMap';
import { fraStats, detectionFeatures, benefitsData, useCases, problemSolutionData, priorityDistricts, stateWiseData } from './mockData';

const FRALandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Navigation Header */}
      <nav className="nav-header">
        <div className="flex items-center gap-2">
          <Leaf className="w-8 h-8 text-white" />
          <span className="font-semibold text-lg text-white">FRA Atlas</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a href="#features" className="nav-link">Features</a>
          <a href="#benefits" className="nav-link">Benefits</a>
          <a href="#map" className="nav-link">Interactive Map</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
        <button className="btn-primary">
          <Database className="w-5 h-5 mr-2" />
          Explore Dashboard
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="heading-1 mb-6">
            AI-Powered Forest Rights Asset Mapping
          </h1>
          <p className="body-large mb-8" style={{ color: '#374151' }}>
            Using AI and Computer Vision to detect and classify forest land-use for smarter governance, 
            transparent FRA verification, and sustainable tribal development across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              <MapPin className="w-5 h-5 mr-2" />
              View Interactive Map
            </button>
            <button className="btn-secondary">
              <BarChart3 className="w-5 h-5 mr-2" />
              See Impact Metrics
            </button>
          </div>
        </div>
      </section>

      {/* Problem vs Solution Section */}
      <section className="section">
        <div className="container">
          <h2 className="heading-2 text-center mb-12">Transforming Forest Rights Management</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Problems */}
            <div className="space-y-6">
              <h3 className="heading-3 mb-4" style={{ color: '#dc2626' }}>Current Challenges</h3>
              {problemSolutionData.problems.map((problem, index) => (
                <div key={index} className="feature-card" style={{ borderLeft: '4px solid #dc2626' }}>
                  <div className="text-2xl mb-2">{problem.icon}</div>
                  <h4 className="font-semibold mb-2 text-gray-900">{problem.title}</h4>
                  <p className="body-small">{problem.description}</p>
                </div>
              ))}
            </div>
            
            {/* Solutions */}
            <div className="space-y-6">
              <h3 className="heading-3 mb-4" style={{ color: '#16a34a' }}>AI-Powered Solutions</h3>
              {problemSolutionData.solutions.map((solution, index) => (
                <div key={index} className="feature-card" style={{ borderLeft: '4px solid #16a34a' }}>
                  <div className="text-2xl mb-2">{solution.icon}</div>
                  <h4 className="font-semibold mb-2 text-gray-900">{solution.title}</h4>
                  <p className="body-small">{solution.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detection Features Section */}
      <section id="features" className="section-alt">
        <div className="container">
          <h2 className="heading-2 text-center mb-4">What We Detect & Map</h2>
          <p className="body-medium text-center mb-12 text-gray-600">
            Advanced AI algorithms analyze satellite imagery to identify key assets in FRA territories
          </p>
          <div className="grid-4">
            {detectionFeatures.map(feature => (
              <div key={feature.id} className="feature-card text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="heading-3 mb-3">{feature.title}</h3>
                <p className="body-small mb-4">{feature.description}</p>
                <div className="text-sm font-semibold px-3 py-1 rounded-full inline-block" 
                     style={{ color: '#166534', backgroundColor: '#dcfce7' }}>
                  {feature.coverage}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Showcase Section */}
      <section id="benefits" className="section">
        <div className="container">
          <h2 className="heading-2 text-center mb-12">Key Benefits & Impact</h2>
          <div className="grid-3">
            {benefitsData.map((benefit, index) => {
              const IconComponent = benefit.icon === '⚡' ? Zap : 
                                  benefit.icon === '🎯' ? Target :
                                  benefit.icon === '🔗' ? Link :
                                  benefit.icon === '📊' ? BarChart3 :
                                  benefit.icon === '🛡️' ? Shield : Globe;
              
              return (
                <div key={index} className="feature-card">
                  <IconComponent className="w-8 h-8 mb-4" style={{ color: '#2e7d32' }} />
                  <h3 className="heading-3 mb-3">{benefit.title}</h3>
                  <p className="body-small">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Metrics Section */}
      <section className="section-alt">
        <div className="container">
          <h2 className="heading-2 text-center mb-8">Measurable Impact Across India</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{fraStats.totalMapped}</div>
              <div className="stat-label">FRA Claims Digitized</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{fraStats.sqKmCovered}</div>
              <div className="stat-label">Sq. Km Mapped</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{fraStats.communitiesSupported}</div>
              <div className="stat-label">Communities Supported</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{fraStats.accuracyRate}</div>
              <div className="stat-label">Classification Accuracy</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{fraStats.timeSaved}</div>
              <div className="stat-label">Time Reduction</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{fraStats.schemesIntegrated}</div>
              <div className="stat-label">CSS Schemes Integrated</div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section id="map" className="section">
        <div className="container">
          <h2 className="heading-2 text-center mb-4">Interactive FRA Asset Map</h2>
          <p className="body-medium text-center mb-8 text-gray-600">
            Explore live satellite data with toggleable layers showing agricultural land, forest cover, 
            water bodies, and settlements across {Object.keys(stateWiseData).length} states and 19 sample FRA villages
          </p>
          <InteractiveMap />
          
          {/* State-wise Summary */}
          <div className="mt-8">
            <h3 className="heading-3 text-center mb-6">State-wise Coverage Summary</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(stateWiseData).map(([state, data]) => (
                <div key={state} className="feature-card text-center">
                  <h4 className="font-semibold text-base mb-2" style={{ color: '#1b5e20' }}>{state}</h4>
                  <div className="space-y-1 text-sm">
                    <p><strong>{data.villages}</strong> villages mapped</p>
                    <p><strong>{data.totalPattas}</strong> FRA pattas</p>
                    <p><strong>{data.avgForestCover}</strong> avg forest cover</p>
                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                      data.status === 'Active' ? 'priority-low' : 'priority-medium'
                    }`}>
                      {data.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Priority Districts Section */}
      <section className="section-alt">
        <div className="container">
          <h2 className="heading-2 text-center mb-8">Priority Districts for Intervention</h2>
          <div className="priority-table">
            <table>
              <thead>
                <tr>
                  <th>District (State)</th>
                  <th>Priority Score</th>
                  <th>Pending Claims</th>
                  <th>Priority Level</th>
                </tr>
              </thead>
              <tbody>
                {priorityDistricts.map((district, index) => (
                  <tr key={index}>
                    <td className="font-medium">
                      {district.district} ({district.state})
                    </td>
                    <td>{district.score}</td>
                    <td>{district.pending}</td>
                    <td>
                      <span className={`priority-${district.priority.toLowerCase()}`}>
                        {district.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="section">
        <div className="container">
          <h2 className="heading-2 text-center mb-12">Who Benefits from FRA Atlas</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <div key={index} className="feature-card">
                <Users className="w-8 h-8 mb-4" style={{ color: '#2e7d32' }} />
                <h3 className="heading-3 mb-3">{useCase.title}</h3>
                <p className="body-small mb-4">{useCase.description}</p>
                <div className="text-sm font-semibold" style={{ color: '#2e7d32' }}>
                  {useCase.users}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section id="contact" className="section-alt">
        <div className="container text-center">
          <h2 className="heading-2 mb-4">Ready to Transform Forest Rights Management?</h2>
          <p className="body-large mb-8 text-gray-600">
            Join government departments, forest officials, and tribal communities in leveraging 
            AI for transparent, efficient forest rights governance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              <Database className="w-5 h-5 mr-2" />
              Access FRA Dashboard
            </button>
            <button className="btn-secondary">
              <Users className="w-5 h-5 mr-2" />
              Schedule Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Leaf className="w-6 h-6 text-white" />
              <span className="font-semibold text-white">FRA Atlas</span>
              <span className="text-gray-300">• AI-Powered Forest Rights Mapping</span>
            </div>
            <div className="text-sm text-gray-300">
              © 2024 Ministry of Tribal Affairs, Government of India
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FRALandingPage;