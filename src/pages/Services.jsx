import React from 'react';

export default function Services() {
  const services = [
    { title: "Highmast & Poles", icon: "lightbulb", desc: "Expert installation of Highmast and Poles, both with and without civil foundation work, ensuring stability and maximum illumination." },
    { title: "Flag Mast Installation", icon: "flag", desc: "Complete supply and installation of monumental flag masts including comprehensive civil foundation works." },
    { title: "Underground Laying", icon: "cable", desc: "All types of electrical cable laying work, covering both complex underground networks and open surface wiring." },
    { title: "Indoor & Outdoor Wiring", icon: "electrical_services", desc: "End-to-end wiring solutions tailored for industrial and commercial environments, ensuring top-tier safety standards." },
    { title: "Electrical Earthing", icon: "grounded", desc: "Industrial-grade electrical earthing and grounding work to protect critical infrastructure from electrical anomalies." },
    { title: "Panel Installation", icon: "domain", desc: "Precision electrical panel installation and rigorous testing to guarantee operational readiness and safety." },
    { title: "Highmast Maintenance", icon: "construction", desc: "Comprehensive repairing, shifting, and safe dismantling of existing highmast and stadium lighting structures." },
    { title: "Decorative & Industrial", icon: "street_light", desc: "Supply and installation of decorative street light poles, stadium lighting, and rugged industrial lighting fixtures." }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      
      {/* Header Section */}
      <div className="bg-white py-20 border-b border-slate-200">
         <div className="container mx-auto px-6 md:px-12 text-center">
           <span className="inline-block py-1 px-3 bg-blue-100 text-primary text-xs font-bold tracking-widest uppercase rounded mb-4">
             'A' Class Contractor
           </span>
           <h1 className="text-4xl md:text-6xl font-extrabold text-blue-950 mb-6 drop-shadow-sm">Our Services &amp; Capabilities</h1>
           <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
             From heavy industrial laying to decorative street lighting, Saahash India delivers complete electrical solutions with absolute precision.
           </p>
         </div>
      </div>
      
      {/* Dynamic Grid Section */}
      <div className="container mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Decorative background glow on hover */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-primary/20 transition-colors duration-500"></div>
              
              <div className="w-14 h-14 bg-slate-50 text-blue-900 rounded-xl flex items-center justify-center mb-8 border border-slate-100 group-hover:bg-primary group-hover:text-white transition-colors duration-300 relative z-10">
                <span className="material-symbols-outlined text-2xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-blue-950 group-hover:text-primary transition-colors relative z-10">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm relative z-10">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
