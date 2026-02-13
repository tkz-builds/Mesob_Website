
import React, { useState, useEffect } from 'react';

const LiveLoadStatus: React.FC = () => {
  const [currentRow, setCurrentRow] = useState(14201);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRow(prev => {
        const next = prev + Math.floor(Math.random() * 5) + 1;
        return next > 15482 ? 1 : next;
      });
      setPulse(true);
      setTimeout(() => setPulse(false), 300);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={`w-3 h-3 rounded-full ${pulse ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]' : 'bg-emerald-900'} transition-all duration-300`}></div>
        <div>
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Excel Cloud Sync</div>
          <div className="text-xs font-mono text-emerald-500">
            PROCESSING ROW <span className="text-white font-bold">{currentRow.toLocaleString()}</span> / 15,482
          </div>
        </div>
      </div>
      <div className="hidden sm:flex items-center gap-6">
        <div className="text-right">
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Latency</div>
          <div className="text-xs font-mono text-white">42ms</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Integrity</div>
          <div className="text-xs font-mono text-emerald-400">100% SECURE</div>
        </div>
      </div>
    </div>
  );
};

export default LiveLoadStatus;
