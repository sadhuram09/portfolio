import React from 'react';
import FloatingNavbar from './components/FloatingNavbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TechStack from './components/TechStack';
import ProjectsSection from './components/ProjectsSection';
import ResumeCTA from './components/ResumeCTA';
import ContactSection from './components/ContactSection';

// Shared Editorial Standalone Marquee component
function StandaloneMarquee({ texts, bgDark = false, speed = 'normal', reverse = false }: { texts: string[], bgDark?: boolean, speed?: 'normal' | 'fast', reverse?: boolean }) {
  const repeatedText = Array.from({ length: 15 }, () => texts.join(' · ')).join(' · ');
  
  const marqueeClass = reverse 
    ? (speed === 'fast' ? 'marquee-scroll-reverse-fast' : 'marquee-scroll-reverse') 
    : (speed === 'fast' ? 'marquee-scroll-fast' : 'marquee-scroll');

  return (
    <div className={`w-full border-t border-b py-5 overflow-hidden flex select-none ${
      bgDark 
        ? 'bg-neutral-950 border-neutral-900 text-[#F6B436]' 
        : 'bg-[#F6F3EE] border-[#D8D4CC] text-black'
    }`}>
      <div className={`${marqueeClass} flex whitespace-nowrap text-3xl md:text-5xl font-display font-black tracking-widest uppercase`}>
        {repeatedText} &nbsp;&nbsp;&nbsp;&nbsp; {repeatedText}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#F6F3EE] select-none relative overflow-hidden">
      
      {/* Decorative Minimalist Studio Shapes from Clean Minimalism Theme */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#F6B436] rounded-tl-full opacity-5 pointer-events-none z-0" />
      <div className="absolute top-1/4 right-0 w-1 bg-black h-48 pointer-events-none z-0" />
      <div className="absolute top-1/2 left-8 w-4 h-4 bg-[#F6B436] rotate-45 pointer-events-none z-0" />
      <div className="absolute bottom-1/3 left-0 w-1 bg-[#F6B436] h-32 pointer-events-none z-0" />

      {/* 1. Floating Navbar */}
      <FloatingNavbar />

      {/* 2. Hero Section */}
      <HeroSection />

      {/* 3. About Marquee */}
      <StandaloneMarquee texts={['about', 'me', 'who_i_am']} bgDark={true} />

      {/* 4. About Section */}
      <AboutSection />

      {/* 5. Projects Marquee */}
      <StandaloneMarquee texts={['projects', 'live_systems', 'portfolio_lab']} bgDark={false} reverse={true} />

      {/* 6. Tech Stack */}
      <TechStack />

      {/* 7. Projects (visualizers inside cards) */}
      <ProjectsSection />

      {/* 8. Resume CTA */}
      <ResumeCTA />

      {/* 9. Contact Marquee */}
      <StandaloneMarquee texts={['contact', 'reach_out', 'secure_message']} bgDark={true} />

      {/* 10. Contact Section (contains 11. Massive Footer Wordmark) */}
      <ContactSection />

    </div>
  );
}
