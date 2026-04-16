import React, { useState } from 'react';
import './AdminPanel.css';

const AdminPanel = ({ onAddNews, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    category: 'Politics',
    location: 'Tambaram',
    source: '',
    image: ''
  });

  const categories = ['Politics', 'Sports', 'Entertainment', 'Civic', 'Transportation'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      alert('Please fill in at least the title and content.');
      return;
    }

    const newPost = {
      ...formData,
      id: `user_${Date.now()}`,
      publishedAt: new Date().toISOString(),
    };

    onAddNews(newPost);
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="admin-overlay" onClick={onClose}>
      <div className="admin-modal" onClick={e => e.stopPropagation()}>
        <div className="admin-header">
          <h2>✍️ Post New Article</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form-group">
            <label>Headline</label>
            <input 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              placeholder="Enter eye-catching headline" 
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Location</label>
              <input 
                name="location" 
                value={formData.location} 
                onChange={handleChange} 
                placeholder="e.g. Tambaram, Chennai" 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Short Summary</label>
            <textarea 
              name="summary" 
              value={formData.summary} 
              onChange={handleChange} 
              placeholder="Brief overview of the story..." 
              rows="2"
            />
          </div>

          <div className="form-group">
            <label>Full Content</label>
            <textarea 
              name="content" 
              value={formData.content} 
              onChange={handleChange} 
              placeholder="Write the full news story here..." 
              rows="6"
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Source Name</label>
              <input 
                name="source" 
                value={formData.source} 
                onChange={handleChange} 
                placeholder="e.g. Personal Report" 
              />
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input 
                name="image" 
                value={formData.image} 
                onChange={handleChange} 
                placeholder="https://images.unsplash.com/..." 
              />
            </div>
          </div>

          <div className="admin-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">Publish News</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminPanel;
