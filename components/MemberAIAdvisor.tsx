
import React, { useState } from 'react';
import { getSavingsPlan } from '../services/geminiService';

interface MemberAIAdvisorProps {
  balance: number;
}

const MemberAIAdvisor: React.FC<MemberAIAdvisorProps> = ({ balance }) => {
  const [goal, setGoal] = useState('');
  const [plan, setPlan] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!goal) return;
    setIsLoading(true);
    const result = await getSavingsPlan(goal, balance);
    setPlan(result);
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 overflow-hidden relative">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
          <i className="fas fa-lightbulb"></i>
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">AI Goal Strategist</h3>
          <p className="text-xs text-slate-400 font-medium">Plan your financial future with Mesob AI</p>
        </div>
      </div>

      {!plan ? (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">What are you saving for? (e.g. A new house, business equipment, education)</p>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Enter your goal..."
              className="flex-grow px-4 py-2 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
            <button 
              onClick={handleGenerate}
              disabled={isLoading || !goal}
              className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-emerald-700 transition-all disabled:opacity-50"
            >
              {isLoading ? <i className="fas fa-spinner fa-spin"></i> : 'Plan'}
            </button>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="text-sm font-bold text-emerald-700 mb-2">Target: {goal}</div>
          <div className="bg-slate-50 p-4 rounded-xl text-sm text-slate-700 leading-relaxed whitespace-pre-line border border-slate-100">
            {plan}
          </div>
          <button 
            onClick={() => { setPlan(null); setGoal(''); }}
            className="mt-4 text-xs font-bold text-slate-400 hover:text-emerald-600 flex items-center gap-1"
          >
            <i className="fas fa-redo"></i> Create another plan
          </button>
        </div>
      )}
    </div>
  );
};

export default MemberAIAdvisor;
