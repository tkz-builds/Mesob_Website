
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoanApplicationFormProps {
  savingsBalance: number;
}

const LoanApplicationForm: React.FC<LoanApplicationFormProps> = ({ savingsBalance }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    amount: '',
    purpose: '',
    term: '12',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const maxEligible = savingsBalance * 3;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const amountNum = parseFloat(formData.amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setError('Please enter a valid loan amount.');
      return;
    }

    if (amountNum > maxEligible) {
      setError(`Your maximum eligibility is ETB ${maxEligible.toLocaleString()}. Please request a lower amount.`);
      return;
    }

    if (!formData.purpose) {
      setError('Please select the purpose of the loan.');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call to backend/Excel sync
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
          <i className="fas fa-check"></i>
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Application Submitted!</h2>
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          Your loan request of <span className="font-bold text-slate-800">ETB {parseFloat(formData.amount).toLocaleString()}</span> has been received. 
          Our credit committee will review your application and update your portal status within 48 hours.
        </p>
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 inline-block mb-8">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Reference Number</span>
          <span className="font-mono text-lg font-bold text-slate-700">APP-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
        </div>
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => navigate('/portal')}
            className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <button 
        onClick={() => navigate('/portal')}
        className="mb-8 text-slate-500 hover:text-emerald-600 font-medium flex items-center gap-2 transition-colors"
      >
        <i className="fas fa-arrow-left text-sm"></i> Back to Dashboard
      </button>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-slate-900 p-8 text-white">
          <h1 className="text-2xl font-bold">Loan Application</h1>
          <p className="text-slate-400 text-sm mt-1">Submit your request for credit. Review takes up to 48 hours.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Eligibility Indicator */}
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 flex items-center gap-6">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xl">
              <i className="fas fa-chart-line"></i>
            </div>
            <div>
              <div className="text-xs font-bold text-emerald-800 uppercase tracking-widest mb-1">Available Eligibility</div>
              <div className="text-xl font-black text-emerald-900">ETB {maxEligible.toLocaleString()}</div>
              <p className="text-xs text-emerald-700 mt-1">Based on 3x your savings balance (ETB {savingsBalance.toLocaleString()})</p>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl flex items-center gap-3">
              <i className="fas fa-exclamation-circle"></i> {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Requested Amount (ETB)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">ETB</span>
                <input 
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  className="w-full pl-14 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-bold text-slate-700"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Repayment Term</label>
              <select 
                value={formData.term}
                onChange={(e) => setFormData({...formData, term: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-medium text-slate-700 bg-white"
              >
                <option value="6">6 Months</option>
                <option value="12">12 Months</option>
                <option value="18">18 Months</option>
                <option value="24">24 Months</option>
                <option value="36">36 Months</option>
              </select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Loan Purpose</label>
              <select 
                value={formData.purpose}
                onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-medium text-slate-700 bg-white"
                required
              >
                <option value="">Select Purpose</option>
                <option value="Business Expansion">Business Expansion</option>
                <option value="Home Improvement">Home Improvement</option>
                <option value="Education/Tuition">Education/Tuition</option>
                <option value="Emergency/Medical">Emergency/Medical</option>
                <option value="Asset Purchase">Asset Purchase</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Additional Notes (Optional)</label>
              <textarea 
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-sm text-slate-600"
                placeholder="Briefly explain how you will use this loan..."
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Supporting Documents</label>
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-emerald-400 transition-colors group cursor-pointer">
                <i className="fas fa-cloud-upload-alt text-3xl text-slate-300 group-hover:text-emerald-500 mb-3 transition-colors"></i>
                <p className="text-sm font-medium text-slate-500">Click to upload or drag & drop</p>
                <p className="text-[10px] text-slate-400 mt-1">PDF, JPG, or PNG (Max 5MB each)</p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
            <p className="text-xs text-slate-400 italic max-w-xs">
              By submitting this application, you agree to the Mesob Credit policy and authorize a background verification.
            </p>
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`px-10 py-4 rounded-xl font-bold text-white transition-all shadow-xl flex items-center gap-3 ${
                isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20 active:scale-95'
              }`}
            >
              {isSubmitting ? (
                <><i className="fas fa-spinner fa-spin"></i> Processing...</>
              ) : (
                <><i className="fas fa-paper-plane"></i> Submit Application</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoanApplicationForm;
