import React, { useState, useEffect } from 'react';
import { useTodayApod, useApodByDate, useApodGallery, useRandomApods } from './api';
import './styles.css';

function Loading({ message = 'Loading...', small }) {
  return (
    <div className={`loading-container ${small ? 'loading-small' : ''}`}>
      <div className="spinner"></div>
      <p className="loading-message">{message}</p>
    </div>
  );
}

function Error({ message, small }) {
  return (
    <div className={`error-container ${small ? 'error-small' : ''}`}>
      <div className="error-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      </div>
      <div>
        <h3 className="error-title">Houston, we have a problem</h3>
        <p className="error-message">{message}</p>
      </div>
    </div>
  );
}

function Modal({ apod, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handleEscape); document.body.style.overflow = ''; };
  }, [onClose]);

  const isVideo = apod.media_type === 'video';
  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>
        <div className="modal-media">
          {isVideo ? <iframe src={apod.url} title={apod.title} allowFullScreen className="modal-video" /> : <img src={apod.hdurl || apod.url} alt={apod.title} className="modal-image" />}
        </div>
        <div className="modal-content">
          <div><time className="modal-date">{formatDate(apod.date)}</time><h2 className="modal-title">{apod.title}</h2></div>
          <p className="modal-explanation">{apod.explanation}</p>
          <div className="modal-footer">
            {apod.copyright && <div className="modal-credit"><span className="credit-label">Image Credit:</span><span className="credit-value">{apod.copyright}</span></div>}
            {!isVideo && <a href={apod.hdurl || apod.url} target="_blank" rel="noopener noreferrer" className="download-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
              View Full Resolution
            </a>}
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ apod, index = 0, onClick }) {
  return (
    <article className="apod-card" onClick={onClick} style={{ animationDelay: `${Math.min(index * 0.08, 0.8)}s` }}>
      <div className="card-image-wrapper">
        <img src={apod.url} alt={apod.title} className="card-image" loading="lazy" />
        <div className="card-overlay"><span className="view-label">View Details</span></div>
      </div>
      <div className="card-content">
        <time className="card-date">{new Date(apod.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</time>
        <h3 className="card-title">{apod.title}</h3>
        {apod.copyright && <span className="card-credit">© {apod.copyright}</span>}
      </div>
    </article>
  );
}

function TodayView() {
  const { data, loading, error } = useTodayApod();
  const [showModal, setShowModal] = useState(false);

  if (loading) return <Loading message="Loading today's cosmic wonder..." />;
  if (error) return <Error message={error} />;
  if (!data) return null;

  const isVideo = data.media_type === 'video';
  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <section className="today-view">
      <div className="today-hero">
        <div className="hero-badge"><span className="badge-dot"></span>Picture of the Day</div>
        <div className="hero-media-container" onClick={() => setShowModal(true)}>
          {isVideo ? <iframe src={data.url} title={data.title} allowFullScreen className="hero-video" /> : <img src={data.hdurl || data.url} alt={data.title} className="hero-image" />}
          <div className="hero-overlay"><span className="expand-hint">Click to expand</span></div>
        </div>
        <div className="hero-info">
          <div className="hero-date">{formatDate(data.date)}</div>
          <h2 className="hero-title">{data.title}</h2>
          <p className="hero-explanation">{data.explanation}</p>
          {data.copyright && <div className="hero-copyright"><span>Image Credit:</span> {data.copyright}</div>}
        </div>
      </div>
      {showModal && <Modal apod={data} onClose={() => setShowModal(false)} />}
    </section>
  );
}

function GalleryView() {
  const { data, loading, error } = useApodGallery(14);
  const [selectedApod, setSelectedApod] = useState(null);

  if (loading) return <Loading message="Loading cosmic gallery..." />;
  if (error) return <Error message={error} />;

  const images = data.filter(item => item.media_type === 'image');

  return (
    <section className="gallery-view">
      <div className="gallery-header">
        <div className="gallery-intro"><h2>Recent Discoveries</h2><p>Explore the last two weeks of astronomical wonders.</p></div>
        <div className="stat"><span className="stat-value">{images.length}</span><span className="stat-label">Images</span></div>
      </div>
      <div className="gallery-grid">
        {images.map((apod, i) => <Card key={apod.date} apod={apod} index={i} onClick={() => setSelectedApod(apod)} />)}
      </div>
      {selectedApod && <Modal apod={selectedApod} onClose={() => setSelectedApod(null)} />}
    </section>
  );
}

function ExploreView() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedApod, setSelectedApod] = useState(null);
  const { data: dateData, loading: dateLoading, error: dateError } = useApodByDate(selectedDate);
  const { data: randomData, loading: randomLoading, error: randomError, refetch } = useRandomApods(6);

  const today = new Date().toISOString().split('T')[0];
  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <section className="explore-view">
      <div className="explore-section">
        <div className="section-header"><div className="section-icon">📅</div><div><h2>Travel Through Time</h2><p>Pick any date since June 16, 1995</p></div></div>
        <div className="date-picker-container">
          <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} min="1995-06-16" max={today} className="date-input" />
          {selectedDate && <div className="selected-date-display">{formatDate(selectedDate)}</div>}
        </div>
        {dateLoading && <Loading message="Traveling through time..." small />}
        {dateError && <Error message={dateError} small />}
        {dateData && !dateLoading && (
          <div className="date-result" onClick={() => setSelectedApod(dateData)}>
            <div className="result-media">
              {dateData.media_type === 'video' ? <div className="video-thumbnail"><span className="video-icon">▶</span>Video</div> : <img src={dateData.url} alt={dateData.title} />}
            </div>
            <div className="result-info"><h3>{dateData.title}</h3><p>{dateData.explanation.slice(0, 200)}...</p></div>
          </div>
        )}
      </div>
      <div className="explore-section">
        <div className="section-header">
          <div className="section-icon">✧</div>
          <div><h2>Cosmic Roulette</h2><p>Random discoveries from the universe</p></div>
          <button className="shuffle-btn" onClick={refetch} disabled={randomLoading}><span className="shuffle-icon">↻</span>Shuffle</button>
        </div>
        {randomLoading && <Loading message="Discovering the cosmos..." small />}
        {randomError && <Error message={randomError} small />}
        {!randomLoading && !randomError && randomData.length > 0 && (
          <div className="random-grid">
            {randomData.filter(item => item.media_type === 'image').slice(0, 6).map((apod, i) => <Card key={`${apod.date}-${i}`} apod={apod} index={i} onClick={() => setSelectedApod(apod)} />)}
          </div>
        )}
      </div>
      {selectedApod && <Modal apod={selectedApod} onClose={() => setSelectedApod(null)} />}
    </section>
  );
}

function Header({ currentView, onViewChange }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-brand">
          <div className="brand-icon">
            <svg viewBox="0 0 100 100">
              <defs><radialGradient id="g" cx="30%" cy="30%" r="70%"><stop offset="0%" stopColor="#fcd34d" /><stop offset="100%" stopColor="#d97706" /></radialGradient></defs>
              <circle cx="50" cy="50" r="35" fill="url(#g)" /><ellipse cx="50" cy="50" rx="50" ry="12" fill="none" stroke="#fbbf24" strokeWidth="2" opacity="0.6" />
            </svg>
          </div>
          <div className="brand-text"><h1>NASA APOD</h1><span className="brand-subtitle">Explorer</span></div>
        </div>
        <nav className="header-nav">
          <button className={`nav-btn ${currentView === 'today' ? 'active' : ''}`} onClick={() => onViewChange('today')}>◉ Today</button>
          <button className={`nav-btn ${currentView === 'gallery' ? 'active' : ''}`} onClick={() => onViewChange('gallery')}>◫ Gallery</button>
          <button className={`nav-btn ${currentView === 'explore' ? 'active' : ''}`} onClick={() => onViewChange('explore')}>✧ Explore</button>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState('today');

  return (
    <div className="app">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      <main className="main-content">
        {currentView === 'today' && <TodayView />}
        {currentView === 'gallery' && <GalleryView />}
        {currentView === 'explore' && <ExploreView />}
      </main>
      <footer className="footer">
        <p>Data from <a href="https://api.nasa.gov/" target="_blank" rel="noopener noreferrer">NASA Open APIs</a></p>
      </footer>
    </div>
  );
}
