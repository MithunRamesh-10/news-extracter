import React from 'react';
import './BreakingTicker.css';

const BreakingTicker = ({ news }) => {
  return (
    <div className="ticker-wrapper">
      <div className="ticker-label">BREAKING</div>
      <div className="ticker-content">
        <div className="ticker-track">
          {news.map((item, index) => (
            <span key={index} className="ticker-item">
              <img src={item.image} alt="" className="ticker-thumb" />
              <span className="ticker-dot">•</span>
              {item.title}
            </span>
          ))}
          {/* Duplicate for seamless loop */}
          {news.map((item, index) => (
            <span key={`dup-${index}`} className="ticker-item">
              <img src={item.image} alt="" className="ticker-thumb" />
              <span className="ticker-dot">•</span>
              {item.title}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BreakingTicker;
