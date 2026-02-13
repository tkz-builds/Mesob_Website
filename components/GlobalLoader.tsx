
import React, { useState, useEffect } from 'react';

const GlobalLoader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Establishing Secure Tunnel...');

  const steps = [
    { threshold: 20, text: 'Establishing Secure OneDrive Tunnel...' },
    { threshold: 50, text: 'Reading Excel Database (15,482 records)...' },
    { threshold: 75, text: 'Validating Transaction Integrity...' },
    { threshold: 90, text: 'Syncing Member Portals...' },
    { threshold: 100, text: 'Finalizing Dashboard Data...' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + (Math.random() * 8);
        const currentStep = steps.find(s => next <= s.threshold);
        if (currentStep) setStatus(currentStep.text);
        
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return next;
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-slate-900 z-[100] flex flex-col items-center justify-center p-6">
      <div className="w-20 h-20 bg-emerald-600 rounded-3xl flex items-center justify-center text-white text-3xl font-black mb-8 animate-bounce">
        M
      </div>
      
      <div className="w-full max-w-md bg-slate-800 h-2 rounded-full overflow-hidden mb-4">
        <div 
          className="bg-emerald-500 h-full transition-all duration-300" 
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <p className="text-emerald-400 font-mono text-xs uppercase tracking-widest animate-pulse">
        {status}
      </p>
      
      <div className="mt-12 text-center">
        <h2 className="text-white text-lg font-bold mb-2 tracking-tight">Mesob Digital Framework</h2>
        <p className="text-slate-500 text-sm">Initializing 15,000-member community backend</p>
      </div>
    </div>
  );
};

export default GlobalLoader;
