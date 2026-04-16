import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import BreakingTicker from './components/BreakingTicker';
import NewsCard from './components/NewsCard';
import NewsModal from './components/NewsModal';
import WeatherWidget from './components/WeatherWidget';
import AdminPanel from './components/AdminPanel';
import { initialNews } from './data/newsData';
import './App.css';

function App() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNews, setSelectedNews] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAdmin, setShowAdmin] = useState(false);

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(
    sessionStorage.getItem('is_admin_auth') === 'true'
  );

  const categories = ['All', 'Politics', 'Sports', 'Entertainment', 'Civic', 'Transportation'];

  useEffect(() => {
    // Keyboard shortcut to access Admin Panel (Ctrl + Shift + A)
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        handleAdminAccess();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAdminAuthenticated]);

  const refreshNews = () => {
    setLoading(true);
    setTimeout(() => {
      const savedNews = localStorage.getItem('news_extracter_data_v6');
      if (savedNews) {
        setNews(JSON.parse(savedNews));
      }
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    // Load news from localStorage or initial data
    const savedNews = localStorage.getItem('news_extracter_data_v6');
    if (savedNews) {
      setNews(JSON.parse(savedNews));
    } else {
      setNews(initialNews);
      localStorage.setItem('news_extracter_data_v6', JSON.stringify(initialNews));
    }
    setLoading(false);
  }, []);

  const handleAdminAccess = () => {
    if (isAdminAuthenticated) {
      setShowAdmin(true);
    } else {
      const password = prompt('Enter Admin Password:');
      if (password === 'admin123') { // This is the secret access
        setIsAdminAuthenticated(true);
        sessionStorage.setItem('is_admin_auth', 'true');
        setShowAdmin(true);
      } else if (password !== null) {
        alert('Access Denied: Incorrect Password');
      }
    }
  };

  const handleAddNews = (newPost) => {
    const updatedNews = [newPost, ...news];
    setNews(updatedNews);
    localStorage.setItem('news_extracter_data_v6', JSON.stringify(updatedNews));
  };

  const handleDeleteNews = (id) => {
    if (window.confirm('Are you sure you want to delete this news post?')) {
      const updatedNews = news.filter(item => item.id !== id);
      setNews(updatedNews);
      localStorage.setItem('news_extracter_data_v6', JSON.stringify(updatedNews));
    }
  };

  // Logic to separate "Latest Updates" (Posted within last 24 hours) vs "Older News"
  const currentTime = new Date().getTime();
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;

  const filteredNews = activeCategory === 'All' 
    ? news 
    : news.filter(item => item.category === activeCategory);

  const todaysNews = filteredNews.filter(item => {
    const postTime = new Date(item.publishedAt).getTime();
    return (currentTime - postTime) < ONE_DAY_MS;
  });
  
  const olderNews = filteredNews.filter(item => {
    const postTime = new Date(item.publishedAt).getTime();
    return (currentTime - postTime) >= ONE_DAY_MS;
  });

  const trendingNews = news.slice(0, 5);

  return (
    <div className="app">
      <Header />
      <Navbar 
        categories={categories} 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />
      <BreakingTicker news={news.slice(0, 5)} />
      
      <main className="container main-portal">
        <div className="feed-column">
          <div className="content-header">
            <h2 className="section-title">
              {activeCategory.toUpperCase()} NEWS
              <span className="timestamp">{new Date().toLocaleDateString()}</span>
            </h2>
            <button 
              className={`refresh-btn ${loading ? 'spinning' : ''}`} 
              onClick={refreshNews}
              disabled={loading}
            >
              {loading ? '↺ Updating...' : '↻ Refresh Feed'}
            </button>
          </div>

          <div className="news-section">
            <h3>LATEST UPDATES</h3>
            {todaysNews.length > 0 ? (
              <div className="news-grid">
                {todaysNews.map(item => (
                  <div key={item.id} className="news-card-wrapper">
                    <NewsCard news={item} onOpen={() => setSelectedNews(item)} />
                    {isAdminAuthenticated && (
                      <button className="delete-overlay" onClick={() => handleDeleteNews(item.id)}>🗑️ Delete</button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-news">
                <p>No new {activeCategory.toLowerCase()} updates in the last 24 hours. Check back later!</p>
              </div>
            )}
          </div>

          {olderNews.length > 0 && (
            <div className="older-section">
              <h2 className="section-title">
                OLDER NEWS
              </h2>
              <div className="news-grid">
                {olderNews.map(item => (
                  <div key={item.id} className="news-card-wrapper">
                    <NewsCard news={item} onOpen={() => setSelectedNews(item)} />
                    {isAdminAuthenticated && (
                      <button className="delete-overlay" onClick={() => handleDeleteNews(item.id)}>🗑️ Delete</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="sidebar-column">
          <WeatherWidget />
          
          <div className="trending-section">
            <h3 className="sidebar-title">Trending Headlines</h3>
            <div className="trending-list">
              {trendingNews.map((item, i) => (
                <div key={item.id} className="trending-item" onClick={() => setSelectedNews(item)}>
                  <span className="trend-num">{i + 1}</span>
                  <div className="trend-info">
                    <span className="trend-cat">{item.category}</span>
                    <p className="trend-title">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ad-box">
            <p>CSK Tickets Live!</p>
            <span>Book Now →</span>
          </div>
        </aside>
      </main>

      <NewsModal news={selectedNews} onClose={() => setSelectedNews(null)} />
      
      {showAdmin && isAdminAuthenticated && (
        <AdminPanel 
          onAddNews={handleAddNews} 
          onClose={() => setShowAdmin(false)} 
        />
      )}

      <footer className="main-footer">
        <div className="container">
          <p>&copy; 2026 Tambaram Today - Live News Dashboard</p>
          <div className="footer-links">
            <span onClick={handleAdminAccess} style={{ cursor: 'pointer' }}>Admin Panel</span> • <span>About</span> • <span>Contact</span> • <span>Privacy Policy</span>
          </div>
        </div>
      </footer>
    </div>


  );
}

export default App;

