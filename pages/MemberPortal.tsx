
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, SavingsAccount, Loan, Transaction } from '../types';
import { MOCK_TRANSACTIONS, MOCK_LOANS } from '../constants';
import { getMemberInsight } from '../services/geminiService';
import MemberAIAdvisor from '../components/MemberAIAdvisor';

interface MemberPortalProps {
  user: User;
}

const MemberPortal: React.FC<MemberPortalProps> = ({ user }) => {
  const [aiInsight, setAiInsight] = useState<string>('Analyzing your account growth...');
  
  const savings: SavingsAccount = {
    balance: 45000,
    monthlyContribution: 5000,
    lastInterestDate: '2023-11-30'
  };

  useEffect(() => {
    getMemberInsight(savings.balance, savings.monthlyContribution).then(setAiInsight);
  }, []);

  const loans = MOCK_LOANS;
  const transactions = MOCK_TRANSACTIONS;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome, {user.name}</h1>
          <p className="text-slate-500 font-medium mt-1">Member ID: <span className="text-emerald-600">{user.memberId}</span> • Dashboard Overview</p>
        </div>
        <div className="flex gap-3">
          <Link 
            to="/apply-loan" 
            className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all flex items-center gap-2"
          >
            <i className="fas fa-plus-circle"></i> New Loan Request
          </Link>
          <button className="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center gap-2">
            <i className="fas fa-file-pdf text-red-500"></i> Statement
          </button>
        </div>
      </div>

      {/* AI Advisor Card */}
      <div className="mb-8 bg-gradient-to-r from-emerald-600 to-teal-700 p-6 rounded-2xl shadow-xl flex items-center gap-6 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <i className="fas fa-robot text-9xl"></i>
        </div>
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 backdrop-blur-sm border border-white/30">
          <i className="fas fa-magic text-2xl text-emerald-100"></i>
        </div>
        <div className="relative z-10">
          <h3 className="font-bold text-emerald-100 text-xs uppercase tracking-widest mb-1 flex items-center gap-2">
            AI Smart Advisor
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
          </h3>
          <p className="text-lg font-medium italic">"{aiInsight}"</p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-50 rounded-full group-hover:scale-110 transition-transform"></div>
          <div className="relative z-10">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Savings Balance</div>
            <div className="text-3xl font-black text-slate-900">ETB {savings.balance.toLocaleString()}</div>
            <div className="mt-4 flex items-center gap-2 text-emerald-600 font-bold text-sm">
              <i className="fas fa-arrow-up"></i>
              <span>+ETB {savings.monthlyContribution} this month</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
           <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-50 rounded-full group-hover:scale-110 transition-transform"></div>
           <div className="relative z-10">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Outstanding Loan</div>
            <div className="text-3xl font-black text-slate-900">ETB {loans[0].remainingBalance.toLocaleString()}</div>
            <div className="mt-4 text-slate-500 font-medium text-sm flex items-center gap-2">
              <i className="far fa-calendar-alt"></i>
              Next Due: {loans[0].nextPaymentDate}
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
           <div className="absolute -right-8 -top-8 w-32 h-32 bg-amber-50 rounded-full group-hover:scale-110 transition-transform"></div>
           <div className="relative z-10">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Loan Eligibility</div>
            <div className="text-3xl font-black text-slate-900">ETB {(savings.balance * 3).toLocaleString()}</div>
            <div className="mt-4 text-amber-600 font-bold text-sm flex items-center gap-2">
              <i className="fas fa-info-circle"></i>
              Based on 3x savings rule
            </div>
          </div>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
            <button className="text-sm font-bold text-emerald-600 hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                  <th className="px-6 py-4">Transaction</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {transactions.map(t => (
                  <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-800">{t.description}</div>
                      <div className="text-[10px] text-slate-400">{t.type}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{t.date}</td>
                    <td className={`px-6 py-4 font-bold ${t.type === 'WITHDRAWAL' ? 'text-red-500' : 'text-emerald-600'}`}>
                      {t.type === 'WITHDRAWAL' ? '-' : '+'}ETB {t.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded-md bg-green-50 text-green-600 text-[10px] font-bold">
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-8">
          <MemberAIAdvisor balance={savings.balance} />
          
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Loan Repayment</h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex justify-between text-xs font-bold text-slate-400 mb-2 uppercase">
                  <span>Progress</span>
                  <span>{Math.round((1 - loans[0].remainingBalance / loans[0].amount) * 100)}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-emerald-500 h-2 rounded-full transition-all duration-1000" 
                    style={{ width: `${(1 - loans[0].remainingBalance / loans[0].amount) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Remaining</span>
                <span className="font-bold">ETB {loans[0].remainingBalance.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Next Installment</span>
                <span className="font-bold">ETB 2,450.00</span>
              </div>
              <button className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl mt-4 hover:bg-slate-800 transition-colors">
                Pay Now via Mobile Banking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberPortal;
