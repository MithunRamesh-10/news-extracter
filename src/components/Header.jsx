import React, { useState, useEffect } from 'react';
import logo from '../assets/logo.jpg';
import './Header.css';

const Header = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="main-header">
      <div className="container header-content">
        <div className="logo-section">
          <div className="live-indicator">
            <span className="dot"></span>
            LIVE
          </div>
          <img src={logo} alt="Tambaram Today Logo" className="header-logo" />
        </div>
        
        <div className="meta-info">
          <div className="date-time">
            <div className="current-date">
              {time.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <div className="current-time">
              {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
          </div>
          <div className="location-chip">
            Chennai, TN
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
