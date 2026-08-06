import React from 'react';
import { useResearchAgent } from './hooks/useResearchAgent';
import { SearchScreen } from './components/SearchScreen';
import { ResearchProgress } from './components/ResearchProgress';
import { ResultsScreen } from './components/ResultsScreen';

function App() {
  const { status, currentStep, completedSteps, result, error, startResearch, reset } = useResearchAgent();

  return (
    <div>
      {error && (
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.9)', color: '#fff', padding: '1rem', textAlign: 'center' }}>
          Error: {error}
          <button onClick={reset} style={{ marginLeft: '1rem', textDecoration: 'underline', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>Dismiss</button>
        </div>
      )}

      {status === 'idle' && (
        <SearchScreen onSearch={startResearch} />
      )}

      {status === 'researching' && (
        <ResearchProgress currentStep={currentStep} completedSteps={completedSteps} />
      )}

      {status === 'done' && (
        <ResultsScreen result={result} onReset={reset} />
      )}
    </div>
  );
}

export default App;

