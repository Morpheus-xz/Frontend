import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white pt-20 pb-10 border-t-4 border-primary">
      <div className="container mx-auto px-6 md:px-12 text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-extrabold text-white mb-6">Saahash India</h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              Approved 'A' Class Electrical Contractor. Trading &amp; Marketing of Electrical Goods (Projects &amp; Contracts).
            </p>
            <p className="text-primary font-bold italic">
              "Customer Satisfaction and we trust in long Relationship"
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/#projects" className="text-slate-400 hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/#about" className="text-slate-400 hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Contact Col 1 */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Registered Office</h4>
            <p className="text-slate-400 leading-relaxed mb-4">
              2C/533 Vasundhara<br/>
              Ghaziabad, UP-201012
            </p>
            <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wider mt-6">Marketing Office</h4>
            <p className="text-slate-400 leading-relaxed">
              Office No. 516, 5th Floor<br/>
              Cloud 9 Tower, Sec-1<br/>
              Vaishali Ghaziabad (U.P)-201010
            </p>
          </div>

          {/* Contact Col 2 */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Reach Us</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center justify-center md:justify-start gap-3">
                <span className="material-symbols-outlined text-primary">phone_iphone</span>
                <span className="font-bold text-white">9818102676</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <span className="material-symbols-outlined text-primary">mail</span>
                <a href="mailto:Saahashindia@gmail.com" className="hover:text-white transition-colors">Saahashindia@gmail.com</a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3 mt-4">
                <span className="material-symbols-outlined text-primary">receipt_long</span>
                <span className="text-sm">GST: 09BNHPJ3218G1Z3</span>
              </li>
            </ul>
          </div>
          
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Saahash India. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
