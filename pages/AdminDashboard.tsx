
import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import ExcelSync from '../components/ExcelSync';
import LiveLoadStatus from '../components/LiveLoadStatus';
import { getAdminInsight } from '../services/geminiService';

const DATA = [
  { name: 'Jan', savings: 4000, loans: 2400 },
  { name: 'Feb', savings: 3000, loans: 1398 },
  { name: 'Mar', savings: 2000, loans: 9800 },
  { name: 'Apr', savings: 2780, loans: 3908 },
  { name: 'May', savings: 1890, loans: 4800 },
  { name: 'Jun', savings: 2390, loans: 3800 },
];

const AdminDashboard: React.FC = () => {
  const [aiAnalysis, setAiAnalysis] = useState('Generating macro-financial analysis...');

  useEffect(() => {
    getAdminInsight().then(setAiAnalysis);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Administrator Control Center</h1>
          <p className="text-slate-500 font-medium">Monitoring 15,482 active members across 12 branches.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg hover:bg-slate-800 transition-all flex items-center gap-2">
            <i className="fas fa-file-export"></i> Export Report
          </button>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg hover:bg-emerald-700 transition-all flex items-center gap-2">
            <i className="fas fa-bullhorn"></i> New Announcement
          </button>
        </div>
      </div>

      {/* System Status Banner */}
      <div className="mb-8">
        <LiveLoadStatus />
      </div>

      {/* AI Predictive Analytics */}
      <div className="mb-10 bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-2xl overflow-hidden relative">
        <div className="absolute right-0 bottom-0 opacity-10 p-4">
          <i className="fas fa-microchip text-9xl text-emerald-500"></i>
        </div>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 bg-emerald-500/20 text-emerald-500 rounded-lg flex items-center justify-center">
            <i className="fas fa-brain"></i>
          </div>
          <div>
            <h3 className="text-white font-bold text-sm">AI Predictive Trends</h3>
            <p className="text-slate-500 text-xs">Analysis of 15,482 active member accounts</p>
          </div>
        </div>
        <p className="text-emerald-100 text-lg font-medium leading-relaxed max-w-4xl">
          "{aiAnalysis}"
        </p>
        <div className="mt-6 flex gap-4">
          <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-md text-[10px] font-bold text-emerald-500 uppercase">
            Confidence: 94%
          </div>
          <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-md text-[10px] font-bold text-blue-500 uppercase">
            Data Source: Main_DB.xlsx
          </div>
        </div>
      </div>

      {/* Sync Section */}
      <div className="mb-10">
        <ExcelSync />
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Deposits', value: 'ETB 142.5M', growth: '+12%', icon: 'fa-vault', color: 'text-emerald-600' },
          { label: 'Loan Portfolio', value: 'ETB 92.1M', growth: '+5.4%', icon: 'fa-file-invoice-dollar', color: 'text-blue-600' },
          { label: 'New Members', value: '842', growth: '+18%', icon: 'fa-user-plus', color: 'text-indigo-600' },
          { label: 'Delinquency Rate', value: '0.8%', growth: '-0.2%', icon: 'fa-exclamation-triangle', color: 'text-amber-600' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center ${stat.color}`}>
                <i className={`fas ${stat.icon}`}></i>
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-md ${stat.growth.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {stat.growth}
              </span>
            </div>
            <div className="text-2xl font-black text-slate-900">{stat.value}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Financial Growth Trend</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DATA}>
                <defs>
                  <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="savings" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSavings)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Savings vs Loans Disbursed</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="savings" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="loans" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
