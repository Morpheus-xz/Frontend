import React from 'react';

export default function Projects() {
  const projects = [
    {
      title: "Namami Ganga Project",
      image: "/images/project_ganga.png",
      desc: "Comprehensive electrical infrastructure implementation for riverbank purification plants."
    },
    {
      title: "Airport Lighting Work",
      image: "/images/project_airport.png",
      desc: "Complete runway and terminal lighting systems upgraded to modern energy standards."
    },
    {
      title: "NHAI Infrastructure Project",
      image: "/images/project_highway.png",
      desc: "High mast lighting and street illumination along 50km of critical toll highways."
    },
    {
      title: "City Center Commercial Hub",
      image: "/images/project_ganga.png",
      desc: "End-to-end wiring and panel installation for a massive multi-utility commercial space."
    },
    {
      title: "State Stadium Illumination",
      image: "/images/project_airport.png",
      desc: "High mast flood lighting systems installed for continuous night-time sporting events."
    },
    {
      title: "Rural Electrification Drive",
      image: "/images/project_highway.png",
      desc: "Providing safe and continuous power distribution setups to developing rural sectors."
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      <div className="bg-surface-container-low py-16 border-b border-surface-container">
         <div className="max-w-layout text-center animate-fade-in opacity-0">
           <h1 className="text-4xl md:text-5xl font-headline font-extrabold text-primary mb-6">Featured Projects</h1>
           <p className="text-xl text-on-surface-variant max-w-2xl mx-auto" style={{ animationDelay: '0.1s' }}>A selection of our major infrastructure contributions and electrical contracts across India.</p>
         </div>
      </div>
      
      <div className="max-w-layout py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm group border border-surface-container">
              <div className="relative overflow-hidden aspect-[4/3]">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-headline font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-on-surface-variant leading-relaxed">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
