import React, { useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';

export function SearchScreen({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {/* Glowing Background Elements */}
      <div className="glow-bg"></div>
      <div className="glow-streaks">
        <div className="glow-streak streak-1"></div>
        <div className="glow-streak streak-2"></div>
        <div className="glow-streak streak-3"></div>
      </div>

      <div className="container" style={{ width: '100%', maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
        
        {/* Main Heading Text */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: '700', lineHeight: '1.2', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, #a1a1a1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            AI Investment Research Agent
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
             AI-driven equity research delivering comprehensive company analysis and actionable investment insights.
          </p>
        </div>

        {/* Centered Search Bar (ChatGPT/Gemini style) */}
        <div style={{ width: '100%' }}>
          <form onSubmit={handleSubmit} style={{ position: 'relative', width: '100%' }}>
            <Search style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} size={24} />
            <input 
              type="text" 
              placeholder="Enter a company name (e.g., InsideIIM)" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ 
                paddingLeft: '4.5rem', 
                paddingRight: '4.5rem', 
                height: '4.5rem', 
                fontSize: '1.125rem', 
                backgroundColor: 'rgba(255, 255, 255, 0.03)', 
                border: '1px solid rgba(255, 255, 255, 0.1)', 
                borderRadius: '16px', 
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                transition: 'all 0.3s ease'
              }}
            />
            <button 
              type="submit" 
              className="button"
              style={{ 
                position: 'absolute', 
                right: '0.5rem', 
                top: '0.5rem', 
                bottom: '0.5rem', 
                padding: '0 1.5rem',
                borderRadius: '12px'
              }}
            >
              Analyze <ArrowUpRight size={18} style={{ marginLeft: '0.5rem' }} />
            </button>
          </form>

          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Try:</span>
            {['InsideIIM', 'Zomato', 'Tesla', 'Apple'].map(company => (
              <button 
                key={company} 
                className="button-secondary"
                type="button"
                onClick={() => onSearch(company)}
                style={{ fontSize: '0.875rem', padding: '0.4rem 1rem' }}
              >
                {company}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

