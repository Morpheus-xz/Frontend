import React from 'react';
import Hero from '../components/Hero';
import TrustStrip from '../components/TrustStrip';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import AboutSection from '../components/AboutSection';

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <ProjectsSection />
      <AboutSection />
    </div>
  );
}
