import { useState, useCallback } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

export function useResearchAgent() {
  const [status, setStatus] = useState('idle'); // idle, researching, done, error
  const [currentStep, setCurrentStep] = useState(null);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const startResearch = useCallback(async (companyName) => {
    setStatus('researching');
    setCurrentStep('intake');
    setCompletedSteps([]);
    setResult(null);
    setError(null);

    try {
      const response = await fetch(`http://13.206.142.181:3000/api/research`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ companyName }),
      });

      if (!response.ok) {
        throw new Error('Failed to connect to the research agent.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';
        
        for (const block of lines) {
          const linesInBlock = block.split('\n');
          let event = 'message';
          let data = '';
          
          for (const line of linesInBlock) {
            if (line.startsWith('event: ')) {
              event = line.substring(7).trim();
            } else if (line.startsWith('data: ')) {
              data = line.substring(6).trim();
            }
          }
          
          if (data) {
            const parsed = JSON.parse(data);
            
            if (event === 'progress') {
              setCurrentStep((prev) => {
                if (prev && prev !== parsed.step) {
                  setCompletedSteps((c) => [...new Set([...c, prev])]);
                }
                return parsed.step;
              });
            } else if (event === 'result') {
              setResult(parsed);
            } else if (event === 'error') {
              throw new Error(parsed.message);
            } else if (event === 'complete') {
              setCurrentStep(null);
              setStatus('done');
            }
          }
        }
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
      setStatus('error');
    }
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setCurrentStep(null);
    setCompletedSteps([]);
    setResult(null);
    setError(null);
  }, []);

  return { status, currentStep, completedSteps, result, error, startResearch, reset };
}

