import React from 'react';
import './Navbar.css';

const Navbar = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <nav className="category-nav">
      <div className="container nav-content">
        <ul className="category-list">
          {categories.map(category => (
            <li 
              key={category} 
              className={`category-item ${activeCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </li>
          ))}
        </ul>
        <div className="search-bar">
          <input type="text" placeholder="Search news..." />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
