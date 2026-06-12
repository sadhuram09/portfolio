import React from 'react';
import { Github, Linkedin, FileText, ArrowRight, Star, Cpu, Terminal, Sparkles, Phone, MessageSquare } from 'lucide-react';

export default function HeroSection() {
  const stats = [
    { value: '4+', label: 'PROD GRADED AGENT PLATFORMS' },
    { value: '10+', label: 'COMPLEX LLM AGENTS STACKED' },
    { value: '450+', label: 'LEETCODE ALGO PROBLEMS SOLVED' },
    { value: '3+', label: 'DIALECTS DEPLOYED IN SPEECH-AI' },
  ];

  return (
    <section 
      id="hero"
      className="relative min-h-screen pt-28 md:pt-36 pb-16 px-6 md:px-12 lg:px-20 bg-[#F6F3EE] flex flex-col justify-between border-b border-[#D8D4CC] overflow-hidden"
    >
      {/* Decorative Warm Accent Blur elements to match studio aesthetic */}
      <div className="absolute top-20 right-[-10%] w-[40rem] h-[40rem] bg-[#F6B436]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-[-10%] w-[30rem] h-[30rem] bg-black/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Grid Pattern Behind Hero */}
      <div className="absolute inset-0 bg-[#000]/[0.02] bg-[linear-gradient(to_right,#D8D4CC_1px,transparent_1px),linear-gradient(to_bottom,#D8D4CC_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 flex-1">
        {/* Left column: Massive typography text & labels (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
          
          {/* Top Status Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-black bg-white border border-[#D8D4CC] py-1 px-3 rounded-full shadow-[1px_1px_0px_#000000]">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
              AVAILABLE FOR ELITE INTERNSHIPS & ROLES
            </span>
            <span className="flex items-center gap-1 font-mono text-[10px] font-bold text-[#444444] bg-[#F6B436]/20 py-1 px-3 rounded-full border border-[#F6B436]/40">
              <Cpu className="w-3 h-3 text-[#EAA11A]" /> CMRIT B.E. INFO SCIENCE
            </span>
          </div>

          {/* Massive Display Title */}
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#444444] font-semibold">
              // ENGINEERING INTELLIGENCE FOR THE NEXT AGE
            </p>
            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-black leading-[0.9] uppercase">
              Sadhuram<br />
              <span className="text-[#000000] drop-shadow-[2px_2px_0px_#F6B436]">Agarwal</span>
            </h1>
            <p className="font-sans text-lg md:text-xl text-[#444444] max-w-xl font-medium leading-relaxed">
              Building intelligent platforms and multi-agent neural architectures that think, reason, and solve mission-critical challenges.
            </p>
          </div>

          {/* Social and Main Call To Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <a 
              href="#projects" 
              className="group flex items-center gap-2 px-6 py-3.5 bg-[#F6B436] hover:bg-[#EAA11A] text-black font-sans font-extrabold text-sm tracking-wider rounded-lg border-2 border-black shadow-[4px_4px_0px_#000000] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
            >
              <span>EXPLORE DEPLOYED SYSTEMS</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            {/* Resume Button */}
            <a 
              href="https://drive.google.com/file/d/11qLmdcbC6mLHQKfFKP15AO-aJ9Dc2hQr/view"
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center gap-2 px-4 py-3 bg-white hover:bg-[#F6F3EE] text-black font-mono text-xs font-bold rounded-lg border-2 border-black shadow-[3px_3px_0px_#000000] active:translate-y-0.5 active:shadow-none transition-all"
            >
              <FileText className="w-4 h-4 text-[#F6B436]" />
              <span>RESUME.PDF</span>
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/sadhuram-agarwal-175249279/"
              target="_blank"
              referrerPolicy="no-referrer"
              className="p-3 bg-white hover:bg-[#F6F3EE] text-black rounded-lg border-2 border-black hover:text-[#0077B5] transition-colors shadow-[2px_2px_0px_#000000] active:translate-y-0.5 active:shadow-none"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            {/* GitHub */}
            <a 
              href="https://github.com/sadhuram09"
              target="_blank"
              referrerPolicy="no-referrer"
              className="p-3 bg-white hover:bg-[#F6F3EE] text-black rounded-lg border-2 border-black hover:text-[#333] transition-colors shadow-[2px_2px_0px_#000000] active:translate-y-0.5 active:shadow-none"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>

          {/* Small details */}
          <div className="flex items-center gap-6 text-[10px] font-mono text-neutral-500 pt-2 border-t border-[#D8D4CC]/60">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-zinc-400" /> Full-Stack Architect
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#F6B436]" /> AI/ML Specialist
            </span>
          </div>

        </div>

        {/* Right column: Provided portrait image inside a mustard-yellow display block (5 cols) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end items-center">
          <div className="relative group w-full max-w-[360px] md:max-w-[400px]">
            {/* Outline Box Offset */}
            <div className="absolute inset-0 bg-black rounded-2xl translate-x-3 translate-y-3 transition-transform group-hover:translate-x-2 group-hover:translate-y-2" />
            
            {/* Image Container with Yellow Frame */}
            <div className="relative overflow-hidden bg-[#F6B436] p-4 rounded-2xl border-2 border-black aspect-[4/5] flex flex-col justify-between">
              
              {/* Photo */}
              <div className="w-full flex-1 rounded-xl overflow-hidden border border-black/10 bg-[#EAA11A] relative shadow-inner">
                <img 
                  src="https://i.postimg.cc/tgHB9Rft/Screenshot-2026-06-12-140546.png" 
                  alt="Sadhuram Agarwal Portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-105 hover:grayscale-0 transition-all duration-700 hover:scale-105"
                />
              </div>

              {/* Tag / Meta Labels at the bottom of the picture block */}
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-black/10 font-mono text-[10px] text-black font-bold">
                <span>FILE_PORTRAIT_009</span>
                <span>CMRIT // IS DEPT</span>
              </div>
            </div>
            
            {/* Cute accent label pinned on top of picture */}
            <div className="absolute -top-3 -left-3 bg-black text-[#F6B436] border border-black py-1 px-3 text-[10px] font-mono tracking-widest rounded-tl-lg font-bold shadow-md">
              PORTRAIT_IMG
            </div>
          </div>
        </div>
      </div>

      {/* Grid of stats at bottom of hero */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-10 border-t border-[#D8D4CC]/80">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col space-y-1.5 border-l border-[#D8D4CC] pl-4">
            <span className="font-display font-black text-3xl md:text-4xl text-black tracking-tight">{stat.value}</span>
            <span className="font-mono text-[9px] text-[#444444] font-semibold leading-relaxed tracking-wider">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
