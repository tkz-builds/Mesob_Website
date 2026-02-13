
import React from 'react';
import { Link } from 'react-router-dom';

const PublicHome: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-emerald-900 text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
           <img 
            src="https://picsum.photos/seed/ethiopian_pattern/1920/1080" 
            alt="Pattern" 
            className="w-full h-full object-cover grayscale brightness-50"
           />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-bold tracking-wide uppercase mb-6 border border-emerald-500/30">
              Established 2023
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 leading-tight">
              Community Finance <br/> <span className="text-emerald-400">Perfected.</span>
            </h1>
            <p className="text-xl text-emerald-100/80 mb-10 max-w-lg leading-relaxed">
              Mesob brings the power of cooperative banking to your fingertips. Serving 15,000 members with secure, transparent, and digital savings & credit services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/login" className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold rounded-xl text-center transition-all transform hover:-translate-y-1 shadow-xl shadow-emerald-500/20">
                Member Portal Login
              </Link>
              <Link to="/about" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-bold rounded-xl text-center transition-all">
                Learn More
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-8">
               <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/user${i}/100`} className="w-10 h-10 rounded-full border-2 border-emerald-900 shadow-lg" alt="User" />
                 ))}
                 <div className="w-10 h-10 rounded-full bg-emerald-500 border-2 border-emerald-900 flex items-center justify-center text-xs font-bold">+15k</div>
               </div>
               <p className="text-emerald-100/60 text-sm font-medium">Trusted by 15,000+ members nationwide</p>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <div className="absolute -inset-4 bg-emerald-500 rounded-3xl blur-3xl opacity-20 animate-pulse"></div>
            <img 
              src="https://picsum.photos/seed/savings/800/600" 
              className="relative rounded-3xl shadow-2xl border border-white/10" 
              alt="Dashboard Preview"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Core Services</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Financial tools designed for your growth, backed by community solidarity.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: 'fa-piggy-bank', title: 'Regular Savings', desc: 'Secure monthly contributions with competitive interest rates and flexible withdrawals.', color: 'bg-blue-50 text-blue-600' },
            { icon: 'fa-hand-holding-dollar', title: 'Personal Loans', desc: 'Access credit up to 3x your savings balance with low interest and fair repayment terms.', color: 'bg-emerald-50 text-emerald-600' },
            { icon: 'fa-users', title: 'Community Fund', desc: 'Mutual aid contributions for emergency situations and community development projects.', color: 'bg-amber-50 text-amber-600' },
          ].map((service, idx) => (
            <div key={idx} className="p-8 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:shadow-xl transition-all group">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-6 transition-transform group-hover:scale-110 ${service.color}`}>
                <i className={`fas ${service.icon}`}></i>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
              <Link to="/services" className="text-emerald-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                Learn more <i className="fas fa-arrow-right text-xs"></i>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-emerald-600 rounded-3xl p-12 text-white grid grid-cols-2 lg:grid-cols-4 gap-8 text-center shadow-2xl">
            <div>
              <div className="text-4xl font-bold mb-2">15,000+</div>
              <div className="text-emerald-100 text-sm uppercase tracking-widest font-semibold">Total Members</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">ETB 120M</div>
              <div className="text-emerald-100 text-sm uppercase tracking-widest font-semibold">Total Savings</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">ETB 85M</div>
              <div className="text-emerald-100 text-sm uppercase tracking-widest font-semibold">Loans Disbursed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.2%</div>
              <div className="text-emerald-100 text-sm uppercase tracking-widest font-semibold">Repayment Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Ready to secure your financial future?</h2>
          <p className="text-slate-600 mb-10 text-lg">Join Mesob today and benefit from our digitised, member-first approach to community banking.</p>
          <div className="flex justify-center gap-4">
            <button className="px-8 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors">Apply for Membership</button>
            <button className="px-8 py-3 bg-emerald-50 text-emerald-700 font-bold rounded-lg hover:bg-emerald-100 transition-colors">Contact Agent</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PublicHome;
