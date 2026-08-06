import React from 'react';
import { CheckCircle2, CircleDashed } from 'lucide-react';

const stepsOrder = [
  'intake',
  'research_news',
  'research_financials',
  'research_competitive',
  'synthesize',
  'decide'
];

const stepLabels = {
  intake: "Resolving company identity...",
  research_news: "Gathering recent news & sentiment...",
  research_financials: "Pulling financial metrics...",
  research_competitive: "Assessing competitive position...",
  synthesize: "Forming investment thesis...",
  decide: "Finalizing verdict..."
};

export function ResearchProgress({ currentStep, completedSteps }) {
  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {/* Glowing Background Elements */}
      <div className="glow-bg"></div>
      <div className="glow-streaks">
        <div className="glow-streak streak-1"></div>
        <div className="glow-streak streak-2"></div>
        <div className="glow-streak streak-3"></div>
      </div>

      <div className="container" style={{ width: '100%', maxWidth: '600px', position: 'relative', zIndex: 10 }}>
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', background: 'linear-gradient(to right, #fff, #a1a1a1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
            Analyzing Data
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
            Please wait while our AI researches multiple sources.
          </p>
        </div>

        <div style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.03)', 
          border: '1px solid rgba(255, 255, 255, 0.1)', 
          borderRadius: '24px', 
          padding: '2.5rem',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {stepsOrder.map((step) => {
              const isCompleted = completedSteps.includes(step);
              const isCurrent = currentStep === step;
              const isPending = !isCompleted && !isCurrent;
              
              return (
                <div key={step} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem',
                  opacity: isPending ? 0.3 : 1,
                  transition: 'all 0.3s ease'
                }}>
                  {isCompleted ? (
                    <CheckCircle2 size={24} style={{ color: 'var(--signal-invest)' }} />
                  ) : isCurrent ? (
                    <CircleDashed size={24} style={{ color: '#fff' }} className="pulse" />
                  ) : (
                    <CircleDashed size={24} style={{ color: 'var(--text-muted)' }} />
                  )}
                  
                  <span style={{ 
                    fontSize: '1.125rem',
                    color: isCurrent ? '#fff' : (isCompleted ? 'var(--text-secondary)' : 'var(--text-muted)'),
                    fontWeight: isCurrent ? 600 : 400
                  }}>
                    {stepLabels[step]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

