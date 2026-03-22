import React from 'react';
import { Link } from 'react-router-dom';

export default function ServicesSection() {
  const topServices = [
    { title: "Highmast & Poles", icon: "lightbulb", desc: "Complete installation with civil works." },
    { title: "Underground Laying", icon: "cable", desc: "Complex cable networks and open wiring." },
    { title: "Panel Installation", icon: "domain", desc: "Precision electrical panel setup and testing." },
    { title: "Electrical Earthing", icon: "grounded", desc: "Industrial-grade safety grounding solutions." },
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-white" id="services">
      <div className="container mx-auto">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-6">Core Engineering Services</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            From laying massive underground networks to installing towering highmasts, we offer a comprehensive suite of Class 'A' electrical contracting services.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {topServices.map((service, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-2xl hover:bg-blue-50 border border-transparent hover:border-blue-100 transition-all duration-300 group text-center shadow-sm">
              <div className="w-16 h-16 mx-auto bg-white shadow-sm text-primary rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-3xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-3">{service.title}</h3>
              <p className="text-slate-600 text-sm">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/services" className="inline-flex items-center gap-2 bg-blue-950 hover:bg-primary text-white font-bold py-4 px-10 rounded-full transition-colors">
            View All Services <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
