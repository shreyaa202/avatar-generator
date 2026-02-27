import React, { useState, useEffect } from 'react';
import { RefreshCw, Download, Sparkles } from 'lucide-react';
import './App.css';

const CATEGORIES = [
  'adventurer',
  'avataaars',
  'bottts',
  'fun-emoji',
  'identicon',
  'lorelei',
  'micah',
  'notionists',
  'open-peeps',
  'personas',
  'pixel-art'
];

function App() {
  const [category, setCategory] = useState('bottts');
  const [seed, setSeed] = useState('');
  const [loading, setLoading] = useState(true);
  const [isSpinning, setIsSpinning] = useState(false);

  // Generate a random string for the seed
  const generateSeed = () => {
    return Math.random().toString(36).substring(2, 10);
  };

  const handleNext = () => {
    setIsSpinning(true);
    setLoading(true);
    setSeed(generateSeed());
    setTimeout(() => setIsSpinning(false), 600); // match animation duration
  };

  useEffect(() => {
    // Initial avatar load
    setSeed(generateSeed());
  }, []);

  const avatarUrl = seed ? `https://api.dicebear.com/7.x/${category}/svg?seed=${seed}` : '';

  const handleDownload = async () => {
    try {
      const response = await fetch(avatarUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `avatar-${category}-${seed}.svg`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading avatar:', error);
      alert('Failed to download avatar. You can right-click the image and select "Save image as..."');
    }
  };

  return (
    <div className="app-container">
      <div className="glass-card">
        
        <header className="header">
          <h1><Sparkles size={28} color="var(--accent-light)" /> AvatarGen</h1>
          <p>Find your perfect profile picture</p>
        </header>

        <div className="category-group">
          <label className="category-label" htmlFor="category-select">Style Category</label>
          <select 
            id="category-select"
            className="category-select" 
            value={category} 
            onChange={(e) => {
              setCategory(e.target.value);
              setLoading(true);
            }}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
              </option>
            ))}
          </select>
        </div>

        <div className="avatar-display-container">
          {loading && <div className="spinner"></div>}
          {avatarUrl && (
            <img 
              key={avatarUrl} // Forces re-render/animation on new avatar
              src={avatarUrl} 
              alt="Generated Avatar" 
              className="avatar-image"
              onLoad={() => setLoading(false)}
              onError={() => setLoading(false)}
              style={loading ? { opacity: 0 } : { opacity: 1 }}
            />
          )}
        </div>

        <div className="controls">
          <button 
            className="btn btn-primary" 
            onClick={handleNext}
          >
            <RefreshCw size={20} className={isSpinning ? 'spin-icon' : ''} />
            Generate Next Avatar
          </button>
          
          <button 
            className="btn btn-secondary" 
            onClick={handleDownload}
            disabled={loading}
          >
            <Download size={20} />
            Download SVG
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;
