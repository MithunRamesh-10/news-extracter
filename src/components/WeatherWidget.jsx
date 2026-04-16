import React from 'react';
import './WeatherWidget.css';

const WeatherWidget = () => {
  return (
    <div className="weather-widget">
      <div className="weather-header">
        <h3>Chennai Weather</h3>
        <span className="weather-status">LIVE</span>
      </div>
      <div className="weather-main">
        <div className="weather-icon">⛈️</div>
        <div className="weather-temp">
          <span className="temp-val">32°</span>
          <span className="temp-unit">C</span>
        </div>
      </div>
      <div className="weather-desc">
        Partly cloudy with moderate rain/thunderstorms expected.
      </div>
      <div className="weather-details">
        <div className="w-detail">
          <span className="w-label">High</span>
          <span className="w-val">36°</span>
        </div>
        <div className="w-detail">
          <span className="w-label">Low</span>
          <span className="w-val">26°</span>
        </div>
        <div className="w-detail">
          <span className="w-label">Humidity</span>
          <span className="w-val">74%</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
