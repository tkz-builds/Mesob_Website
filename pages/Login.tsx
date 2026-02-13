
import React, { useState } from 'react';
import { MOCK_USER, MOCK_ADMIN } from '../constants';

interface LoginProps {
  onLogin: (role: 'MEMBER' | 'ADMIN') => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [memberId, setMemberId] = useState('');
  const [password, setPassword] = useState('');
  const [loginType, setLoginType] = useState<'password' | 'otp'>('password');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, validate credentials
    if (memberId.toLowerCase().includes('admin')) {
      onLogin('ADMIN');
    } else {
      onLogin('MEMBER');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
          <div className="bg-emerald-600 p-8 text-white text-center">
            <div className="w-16 h-16 bg-white/20 rounded-2xl mx-auto flex items-center justify-center text-3xl font-bold mb-4">M</div>
            <h2 className="text-2xl font-bold">Welcome Back</h2>
            <p className="text-emerald-100 text-sm mt-2 opacity-80">Access your Mesob accounts and services.</p>
          </div>
          
          <div className="p-8">
            <div className="flex bg-slate-100 p-1 rounded-xl mb-8">
              <button 
                onClick={() => setLoginType('password')}
                className={`flex-grow py-2.5 text-sm font-bold rounded-lg transition-all ${loginType === 'password' ? 'bg-white shadow-md text-emerald-600' : 'text-slate-500'}`}
              >
                Password
              </button>
              <button 
                onClick={() => setLoginType('otp')}
                className={`flex-grow py-2.5 text-sm font-bold rounded-lg transition-all ${loginType === 'otp' ? 'bg-white shadow-md text-emerald-600' : 'text-slate-500'}`}
              >
                Phone + OTP
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Member ID or Phone</label>
                <input 
                  type="text" 
                  value={memberId}
                  onChange={(e) => setMemberId(e.target.value)}
                  placeholder="MESOB-XXXXX" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  required
                />
              </div>
              
              {loginType === 'password' ? (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Password</label>
                    <a href="#" className="text-xs text-emerald-600 font-bold hover:underline">Forgot?</a>
                  </div>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    required
                  />
                </div>
              ) : (
                <div className="text-center p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                  <p className="text-xs font-semibold text-emerald-700">We'll send a 6-digit code to your registered mobile number ending in *567.</p>
                </div>
              )}

              <button 
                type="submit"
                className="w-full py-4 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-95"
              >
                {loginType === 'password' ? 'Log In to Portal' : 'Send OTP Code'}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500">Not a member yet?</p>
              <button className="mt-2 text-emerald-600 font-bold hover:underline">Apply for Membership</button>
            </div>
          </div>
        </div>
        
        <div className="mt-8 flex justify-center gap-6 text-slate-400">
          <i className="fab fa-whatsapp text-2xl hover:text-green-500 cursor-pointer transition-colors"></i>
          <i className="fab fa-telegram text-2xl hover:text-blue-400 cursor-pointer transition-colors"></i>
        </div>
        <p className="text-center text-[10px] text-slate-400 mt-6 uppercase tracking-widest">Secure 256-bit AES Encryption</p>
      </div>
    </div>
  );
};

export default Login;
