import React from 'react';
import './NewsCard.css';

const NewsCard = ({ news, onOpen }) => {
  const { title, summary, publishedAt, location, category, source, image } = news;
  
  const formattedDate = new Date(publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="news-card" onClick={onOpen}>
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-image" />
        <div className="card-badge">{category}</div>
      </div>
      <div className="card-content">
        <div className="card-meta">
          <span className="card-location">📍 {location}</span>
          <span className="card-date">{formattedDate}</span>
        </div>
        <h3 className="card-title">{title}</h3>
        <p className="card-summary">{summary}</p>
        <div className="card-footer">
          <span className="card-source">Source: {source}</span>
          <button className="read-more" onClick={(e) => { e.stopPropagation(); onOpen(); }}>
            Read Full Story →
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
