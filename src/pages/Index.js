import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const Index = () => {
  const navigate = useNavigate();

  const handleStartTracking = () => navigate('/tracking');

  return (
    <div className="hero-section">
      <nav className="navbar">
        <div className="logo-container">
          <span>🚦</span>
          <span className="logo-text">PulseTraffic</span>
        </div>
        {/* ← Dashboard button now also goes to /tracking */}
        <button className="dashboard-btn" onClick={handleStartTracking}>
          Open Dashboard
        </button>
      </nav>

      <div className="main-glow"></div>

      <div className="content-wrapper">
        <p className="top-label">Real-Time Intelligence</p>

        <h1 className="main-title">
          Smart Traffic <br/>
          <span className="highlight-glow">Management System</span>
        </h1>

        <p className="description">
          Monitor traffic flow, detect congestion, coordinate emergency vehicles,<br/>
          and keep cities moving — all in real time.
        </p>

        <div className="button-group">
          <button className="cta-button" onClick={handleStartTracking}>
            🚀 Start Tracking
          </button>
        </div>

        <div className="status-dots">
          <span className="dot dot-red"></span>
          <span className="dot dot-amber"></span>
          <span className="dot dot-green"></span>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="features-section">
        <div className="feature-card">
          <span className="card-icon">📍</span>
          <h3>Live Tracking</h3>
          <p>Track all vehicles and users in real time with simulated GPS markers on an interactive map.</p>
        </div>
        <div className="feature-card">
          <span className="card-icon">🚔</span>
          <h3>Police Alerts</h3>
          <p>Automatic crowd detection triggers police notifications when congestion spikes.</p>
        </div>
        <div className="feature-card">
          <span className="card-icon">🚑</span>
          <h3>Emergency Mode</h3>
          <p>One-click emergency activation — signals turn green, ambulance gets priority routing.</p>
        </div>
        <div className="feature-card">
          <span className="card-icon">🗺️</span>
          <h3>Route Analysis</h3>
          <p>Compare routes by travel time and congestion levels to find the fastest path.</p>
        </div>
      </div>

      <footer className="site-footer">
        PulseTraffic — Smart Traffic Management System
      </footer>
    </div>
  );
};

export default Index;