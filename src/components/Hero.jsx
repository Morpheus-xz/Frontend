import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <header className="pt-32 pb-20 md:pt-48 md:pb-32 bg-white overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 space-y-8">
            <span className="inline-block py-1 px-3 bg-blue-50 text-primary text-xs font-bold tracking-widest uppercase rounded">
              Approved 'A' Class Electrical Contractor
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-blue-950 leading-tight tracking-tight">
              Trading &amp; Marketing of <span className="text-primary">Electrical Goods</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-light max-w-lg">
              Providing complete electrical solutions under one roof. Expert in both projects and contracts for heavy industry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="#about" className="bg-primary hover:bg-blue-800 text-white font-bold py-4 px-8 rounded flex items-center justify-center gap-2 transition-colors">
                Company Profile
                <span className="material-symbols-outlined text-sm">arrow_downward</span>
              </Link>
              <Link to="/services" className="bg-slate-100 hover:bg-slate-200 text-blue-900 font-bold py-4 px-8 rounded flex items-center justify-center transition-colors">
                Our Services
              </Link>
            </div>
          </div>
          
          <div className="w-full md:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img 
                src="/images/project_airport.png" 
                alt="Saahash India Industrial Electrical Works" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
