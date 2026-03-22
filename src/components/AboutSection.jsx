import React from 'react';

export default function AboutSection() {
  const team = [
    { name: "Mrs. Anita Jadon", role: "Director (Sales & Marketing)", desc: "Electrical Engineer" },
    { name: "Mr. Ravi Roshan Jadon", role: "GM Sales & Project", desc: "12 years experience in Sales and Project Handling." },
    { name: "Mr. Ashish", role: "Senior Accountant", desc: "C.A. with 6+ years experience in Finance & Accounts." },
    { name: "Mr. Vijender Pal", role: "Sales Manager", desc: "5 years experience." }
  ];

  return (
    <section className="py-24 bg-slate-50" id="about">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-blue-950 mb-6">Company Profile</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            M/s Saahash India was incorporated on 10th April 2018 by Mrs. Anita Jadon to provide complete electrical solutions under one roof. 
            Operating from Ghaziabad ("Hot City"), we serve segments like Construction, Power Projects, Cement, Panel Manufacturers, OEMs, and Contractors.
          </p>
          <p className="text-xl font-bold text-primary mt-8 italic">
            "Customer Satisfaction and we trust in long Relationship"
          </p>
        </div>

        <div className="mt-24">
          <h3 className="text-2xl font-bold text-blue-950 mb-10 text-center uppercase tracking-widest">Leadership &amp; Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 text-primary rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <h4 className="text-xl font-bold text-blue-950 mb-2">{member.name}</h4>
                <p className="text-primary font-bold text-sm uppercase tracking-wide mb-3">{member.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
