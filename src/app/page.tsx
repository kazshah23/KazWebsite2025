'use client';

import Navigation from '@/components/ui/Navigation';
import HeroModern from '@/components/sections/Hero-modern';
import About from '@/components/sections/About';
import ExperienceJourney from '@/components/sections/Experience-journey';
import Projects3D from '@/components/sections/Projects-3d';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/ui/Footer';
import MouseTrail from '@/components/effects/MouseTrail';

export default function Home() {
  // Theme is handled by ThemeProvider in layout

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <MouseTrail />
      
      <main className="relative lg:ml-20">
        <HeroModern />
        <About />
        <ExperienceJourney />
        <Projects3D />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}