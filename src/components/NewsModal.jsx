import React from 'react';
import './NewsModal.css';

const NewsModal = ({ news, onClose }) => {
  if (!news) return null;

  const formattedDate = new Date(news.publishedAt).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <div className="modal-header">
          <div className="modal-badges">
            <span className="badge-locality">{news.location}</span>
            <span className="badge-category">{news.category}</span>
          </div>
          <h1 className="modal-title">{news.title}</h1>
          <div className="modal-meta">
            <span className="modal-date">{formattedDate}</span>
            <span className="modal-source">Source: {news.source}</span>
          </div>
        </div>

        <div className="modal-body">
          <img src={news.image} alt={news.title} className="modal-main-image" />
          <div className="modal-full-text">
            {news.content.split('\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <p>For more updates, follow Tambaram Today on social media.</p>
          <button className="btn-primary" onClick={onClose}>Close Article</button>
        </div>
      </div>
    </div>
  );
};

export default NewsModal;
