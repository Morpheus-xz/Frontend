import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="pointer-events-auto bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl text-blue-800 dark:text-blue-400 font-headline tracking-tighter font-bold uppercase rounded-full mt-6 mx-auto w-fit px-8 py-3 shadow-[0px_20px_40px_rgba(30,64,175,0.08)] flex items-center gap-8 transition-all duration-500">
        <Link to="/" className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
          <span className="text-xl font-black text-blue-900 dark:text-blue-50 tracking-tight">SAAHASH INDIA</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-[10px] tracking-widest">
          <Link to="/" className="text-blue-700 dark:text-blue-300 font-bold hover:bg-blue-50/50 dark:hover:bg-blue-900/30 transition-all px-3 py-1 rounded-full">Home</Link>
          <Link to="/services" className="text-slate-500 dark:text-slate-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/30 transition-all px-3 py-1 rounded-full">Services</Link>
          <Link to="/projects" className="text-slate-500 dark:text-slate-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/30 transition-all px-3 py-1 rounded-full">Projects</Link>
          <a href="#contact" className="text-slate-500 dark:text-slate-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/30 transition-all px-3 py-1 rounded-full">Contact</a>
        </div>
      </div>
    </nav>
  );
}
