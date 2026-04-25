import React, { useState } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import LiteratureQC from './components/LiteratureQC';
import ExperimentPlan from './components/ExperimentPlan';

function App() {
  const [step, setStep] = useState('input'); // 'input' | 'loading-qc' | 'qc-result' | 'loading-plan' | 'plan'
  const [query, setQuery] = useState('');
  const [data, setData] = useState(null);

  const handleQuerySubmit = async (newQuery) => {
    setQuery(newQuery);
    setStep('loading-qc');
    
    try {
      const response = await fetch('http://localhost:8000/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: newQuery })
      });
      
      if (!response.ok) throw new Error('Network response was not ok');
      
      const backendData = await response.json();
      setData(backendData);
      setStep('qc-result');
    } catch (error) {
      console.error("Failed to fetch research plan:", error);
      // Fallback or error handling can be added here
      setStep('input');
      alert("Failed to generate plan. Ensure the backend is running and API keys are set.");
    }
  };

  const handleContinueToPlan = () => {
    setStep('loading-plan');
    setTimeout(() => {
      setStep('plan');
    }, 2000); // simulate plan generation delay
  };

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        {step === 'input' && <InputSection onSubmit={handleQuerySubmit} />}
        
        {(step === 'loading-qc' || step === 'qc-result') && (
          <LiteratureQC 
            loading={step === 'loading-qc'} 
            data={data?.qc} 
            onContinue={handleContinueToPlan} 
          />
        )}

        {(step === 'loading-plan' || step === 'plan') && (
          <ExperimentPlan 
            loading={step === 'loading-plan'} 
            data={data?.plan} 
          />
        )}
      </main>
    </>
  );
}

export default App;
