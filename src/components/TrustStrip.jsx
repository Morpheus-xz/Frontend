import React from 'react';

export default function TrustStrip() {
  const brands = [
    "Bajaj Electricals",
    "Crompton Greaves",
    "Usha International",
    "Polycab Wires",
    "HPL Electric",
    "Surya Roshni",
    "Bajaj Electricals", // Repeated for infinite scroll illusion
    "Crompton Greaves",
    "Usha International",
    "Polycab Wires",
  ];

  return (
    <section className="py-12 bg-white border-y border-slate-100 overflow-hidden">
      <div className="container mx-auto px-6 text-center mb-6">
        <p className="text-sm font-bold text-slate-400 tracking-widest uppercase">Associated World Class Brands</p>
      </div>
      <div className="flex w-[200%] sm:w-full animate-marquee">
        <div className="flex w-full justify-around items-center gap-12 sm:gap-20 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 px-4">
          {brands.map((brand, idx) => (
            <div key={idx} className="flex-shrink-0 text-xl md:text-2xl font-extrabold text-blue-900 tracking-tight whitespace-nowrap">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
