import React from 'react';
import { Check, X, AlertTriangle, ArrowRight, ExternalLink, Newspaper, Activity, Building, Briefcase, Globe } from 'lucide-react';

export function ResultsScreen({ result, onReset }) {
  if (!result) return null;

  const {
    company,
    verdict,
    confidence,
    thesis,
    keyPositives,
    keyRisks,
    metrics,
    sources,
    recentNews,
    companyProfile
  } = result;

  const isPositive = verdict === 'INVEST';
  const isNegative = verdict === 'PASS';
  const isNeutral = verdict === 'WATCH';
  
  const mainColor = isPositive ? 'rgba(34, 197, 94, 1)' : isNegative ? 'rgba(239, 68, 68, 1)' : 'rgba(234, 179, 8, 1)';
  const glowColor = isPositive ? 'rgba(34, 197, 94, 0.15)' : isNegative ? 'rgba(239, 68, 68, 0.15)' : 'rgba(234, 179, 8, 0.15)';
  const darkBgColor = isPositive ? 'rgba(34, 197, 94, 0.05)' : isNegative ? 'rgba(239, 68, 68, 0.05)' : 'rgba(234, 179, 8, 0.05)';

  const VerdictIcon = isPositive ? Check : isNegative ? X : Activity;

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>
      
      {/* Background Elements (Same as Landing Page) */}
      <div className="glow-bg"></div>
      <div className="glow-streaks">
        <div className="glow-streak streak-1"></div>
        <div className="glow-streak streak-2"></div>
        <div className="glow-streak streak-3"></div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10, paddingTop: '4rem', paddingBottom: '4rem' }}>
        
        {/* Header Section */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '4rem', fontWeight: '900', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '1.5rem', background: 'linear-gradient(135deg, #ffffff 0%, #a1a1a1 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {company}
            </h1>
            
            {/* Premium Verdict Pill */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.75rem', 
                padding: '0.75rem 1.5rem', 
                borderRadius: '999px', 
                backgroundColor: darkBgColor,
                border: `1px solid ${mainColor}`,
                boxShadow: `0 0 20px ${glowColor}`,
                color: mainColor,
                fontWeight: '800',
                fontSize: '1.25rem',
                letterSpacing: '0.05em'
              }}>
                <VerdictIcon size={24} strokeWidth={3} />
                {verdict}
              </div>
              
              <div className="text-secondary mono" style={{ fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255,255,255,0.03)', padding: '0.75rem 1.25rem', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.05)' }}>
                Confidence: <strong style={{ color: '#fff' }}>{confidence}%</strong>
              </div>
            </div>
          </div>

          <button onClick={onReset} className="button-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
            <ArrowRight size={18} style={{ transform: 'rotate(180deg)' }} /> New Search
          </button>
        </div>

        {/* Top Full-Width Section: Company Overview */}
        {companyProfile && (
          <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', backdropFilter: 'blur(20px)', marginBottom: '2rem', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <h2 className="heading-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
              <Building size={24} /> Company Overview
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <p style={{ fontSize: '1.125rem', lineHeight: 1.8, color: '#d1d5db' }}>
                {companyProfile.description}
              </p>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                {companyProfile.ceo && companyProfile.ceo !== "N/A" && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                      <Briefcase size={20} color="var(--accent-gold)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>Current CEO</div>
                      <div style={{ fontSize: '1.125rem', fontWeight: 600, color: '#fff' }}>{companyProfile.ceo}</div>
                    </div>
                  </div>
                )}
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    <Activity size={20} color="var(--accent-gold)" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>Sector & Industry</div>
                    <div style={{ fontSize: '1.125rem', fontWeight: 600, color: '#fff' }}>{companyProfile.sector} • {companyProfile.industry}</div>
                  </div>
                </div>

                {companyProfile.founder && companyProfile.founder !== "N/A" && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                      <Briefcase size={20} color="var(--accent-gold)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>Founder</div>
                      <div style={{ fontSize: '1.125rem', fontWeight: 600, color: '#fff' }}>{companyProfile.founder}</div>
                    </div>
                  </div>
                )}

                {companyProfile.headquarters && companyProfile.headquarters !== "N/A" && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                      <Building size={20} color="var(--accent-gold)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>Headquarters</div>
                      <div style={{ fontSize: '1.125rem', fontWeight: 600, color: '#fff' }}>{companyProfile.headquarters}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Main Grid Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
          
          {/* Left Column: Thesis, Metrics, News */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Thesis Card */}
            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <h2 className="heading-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                Investment Thesis
              </h2>
              <p style={{ fontSize: '1.25rem', lineHeight: 1.8, color: '#e0e0e0', fontWeight: 300 }}>{thesis}</p>
            </div>

            {/* Financial Snapshot */}
            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <h2 className="heading-2" style={{ marginBottom: '1.5rem' }}>Recent Financial Snapshot</h2>
              <div className="metrics-grid">
                {metrics?.map((metric, i) => (
                  <div key={i} className="metric-card" style={{ backgroundColor: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div className="metric-label" style={{ opacity: 0.7 }}>{metric.label}</div>
                    <div className={`metric-value mono ${
                      metric.sentiment === 'positive' ? 'metric-positive' : 
                      metric.sentiment === 'negative' ? 'metric-negative' : ''
                    }`} style={{ fontSize: '1.75rem' }}>
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed News Highlights */}
            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', flexDirection: 'column' }}>
              <h2 className="heading-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <Newspaper size={24} /> Recent News Highlights
              </h2>
              {recentNews && recentNews.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {recentNews.map((news, i) => (
                    <a key={i} href={news.url} target="_blank" rel="noreferrer" style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      padding: '1.5rem', 
                      backgroundColor: 'rgba(0, 0, 0, 0.2)', 
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      borderRadius: '12px',
                      textDecoration: 'none',
                      color: '#fff',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.2)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                    >
                      <h3 style={{ fontSize: '1.125rem', fontWeight: 600, lineHeight: 1.4 }}>{news.headline}</h3>
                      {news.snippet && (
                        <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
                          {news.snippet}
                        </p>
                      )}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-gold)', fontSize: '0.8rem', marginTop: '0.25rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Read Full Article <ExternalLink size={14} />
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>No detailed news snippets available.</p>
              )}
            </div>

          </div>

          {/* Right Column: Key Positives, Risks */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <h2 className="heading-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--signal-invest)' }}>
                <Check size={20} strokeWidth={3} /> Key Positives
              </h2>
              <ul style={{ listStyle: 'none', marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {keyPositives?.map((positive, i) => (
                  <li key={i} className="list-item" style={{ alignItems: 'flex-start', padding: '1rem', backgroundColor: 'rgba(34, 197, 94, 0.05)', borderRadius: '8px', borderLeft: '3px solid var(--signal-invest)' }}>
                    <span style={{ lineHeight: 1.6, fontSize: '0.95rem', color: '#e5e7eb' }}>{positive}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <h2 className="heading-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--signal-pass)' }}>
                <AlertTriangle size={20} strokeWidth={3} /> Key Risks
              </h2>
              <ul style={{ listStyle: 'none', marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {keyRisks?.map((risk, i) => (
                  <li key={i} className="list-item" style={{ alignItems: 'flex-start', padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.05)', borderRadius: '8px', borderLeft: '3px solid var(--signal-pass)' }}>
                    <span style={{ lineHeight: 1.6, fontSize: '0.95rem', color: '#e5e7eb' }}>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Sources - Vertical Layout */}
        <div className="card" style={{ backgroundColor: 'transparent', border: 'none', padding: '0 1rem' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
             Sources & References
          </h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {sources && sources.length > 0 ? sources.slice(0, 10).map((source, i) => (
              <li key={i}>
                <a href={source.url} target="_blank" rel="noreferrer" className="source-link" style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}>
                  <ExternalLink size={14} style={{ flexShrink: 0, marginTop: '2px' }} />
                  {source.title}
                </a>
              </li>
            )) : (
              <li style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No sources found.</li>
            )}
          </ul>
        </div>

      </div>
    </div>
  );
}

