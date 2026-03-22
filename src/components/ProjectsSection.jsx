import React from 'react';

export default function ProjectsSection() {
  const projects = [
    { 
      title: "Namami Ganga Namo Ghat", 
      location: "Varanasi", 
      desc: "Supply & Installation of RGB Lighting",
      image: "/images/project_ganga.png"
    },
    { 
      title: "Airport Work", 
      location: "Rai Bareilly Fursatganj", 
      desc: "Comprehensive electrical engineering at airport facilities.",
      image: "/images/project_airport.png"
    },
    { 
      title: "Eldeco Aamantran Sec-119", 
      location: "Noida", 
      desc: "Flagmast Supply & Installation with Foundation Work",
      image: "/images/project_highway.png" 
    },
    { 
      title: "MES Projects", 
      location: "Kasauli (HP) & Delhi Cantt", 
      desc: "Military Engineer Services complete electrical contracts.",
      image: "/images/industrial_electrical_work.png"
    },
    { 
      title: "DRDO Projects", 
      location: "Delhi", 
      desc: "High-security electrical grid installations for Defense Research.",
      image: "/images/project_airport.png"
    },
    { 
      title: "NHAI Projects", 
      location: "National Highways", 
      desc: "Highway lighting, highmasts, and toll plaza electrical frameworks.",
      image: "/images/project_highway.png"
    }
  ];

  return (
    <section className="py-32 bg-slate-50" id="projects">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-6">Completed Projects</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Proudly powering national infrastructure, from military cantonments and airports to the sacred ghats of Varanasi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors z-10 w-full h-full"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 block"
                />
              </div>
              <div className="p-8">
                <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">{project.location}</span>
                <h3 className="text-xl font-bold text-blue-950 mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
