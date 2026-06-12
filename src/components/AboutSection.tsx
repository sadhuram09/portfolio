import React from 'react';
import { ArrowUpRight, Cpu, Sparkles, BookOpen, GraduationCap, Goal, MapPin } from 'lucide-react';

export default function AboutSection() {
  const marqueeItems = Array.from({ length: 15 }, () => 'ABOUT · ').join('');

  return (
    <section 
      id="about"
      className="bg-black text-white py-20 relative overflow-hidden border-b border-neutral-900"
    >
      {/* Decorative Radial Burst / Cosmic burst SVGs overlaying the black canvas */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] pointer-events-none opacity-20">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full animate-[spin_100s_linear_infinite] opacity-35 text-neutral-800">
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 10) * Math.PI / 180;
            const x2 = 50 + 50 * Math.cos(angle);
            const y2 = 50 + 50 * Math.sin(angle);
            return (
              <line 
                key={i} 
                x1="50" 
                y1="50" 
                x2={x2} 
                y2={y2} 
                stroke="currentColor" 
                strokeWidth="0.1" 
                strokeDasharray="1 2"
              />
            );
          })}
          <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="0.1" />
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2 2" />
        </svg>
      </div>



      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-16 mt-16 relative z-10">
        <div className="space-y-10">
          
          {/* Narrative Biography & Goals */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F6B436] bg-[#F6B436]/10 px-3 py-1 rounded-full border border-[#F6B436]/20">
                <GraduationCap className="w-4 h-4" /> B.E. INFORMATION SCIENCE STUDENT
              </span>
              <h3 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight uppercase leading-tight">
                Bridging Information Science & Smart Architecture
              </h3>
            </div>

            <p className="font-sans text-neutral-400 text-sm md:text-base leading-relaxed font-medium">
              I am a dedicated Information Science sophomore student at the <strong className="text-white">CMR INSTITUTE OF TECHNOLOGY</strong>, Bangalore. My technical focus revolves around training high-performance ML pipelines and orchestrating layered AI agents equipped with multi-modal reasoning capabilities.
            </p>

            <p className="font-sans text-neutral-400 text-sm md:text-base leading-relaxed">
              When building backend engines, I map complex semantic contexts into persistent vector graphs. Outside of absolute core coding, I actively build <strong className="text-white">Startup Intelligence Platforms</strong>, <strong className="text-white">Football Analytics engines</strong>, and <strong className="text-white">Investment Analysis networks</strong>. I thrive at the critical intersection of predictive model accuracy and client-ready server execution.
            </p>

            {/* Direct Focus Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-neutral-900">
              <div className="bg-neutral-950 p-5 border border-neutral-900 rounded-lg space-y-1">
                <div className="flex items-center gap-1.5 text-[#F6B436]">
                  <Cpu className="w-4 h-4" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">PRIMARY ACADEMICS</span>
                </div>
                <p className="text-xs text-neutral-400 leading-normal">
                  CMR Institute of Technology. Exploring graph analytics, database optimizations, and system validation paradigms.
                </p>
              </div>

              <div className="bg-neutral-950 p-5 border border-neutral-900 rounded-lg space-y-1">
                <div className="flex items-center gap-1.5 text-[#F6B436]">
                  <Goal className="w-4 h-4" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">CAREER VISION</span>
                </div>
                <p className="text-xs text-neutral-400 leading-normal">
                  Secure elite AI/ML research internships, design high-integrity LLM pipelines, and contribute directly to open source smart models.
                </p>
              </div>
            </div>

            {/* Location Indicators */}
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 pt-2 border-t border-neutral-900/40">
              <MapPin className="w-4 h-4 text-neutral-600" />
              <span>Bangalore, Karnataka, India</span>
              <span className="text-neutral-700">|</span>
              <span>Available globally for remote work assignments</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
