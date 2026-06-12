import React from 'react';
import { FileText, ArrowUpRight, CheckCircle, Download, Award, Briefcase } from 'lucide-react';

export default function ResumeCTA() {
  const highlights = [
    'First-Place National AI welfare hacks contributor',
    'Proven production multi-agent system builder',
    'Information Science sophomore with high structural programming competence',
    '450+ LeetCode problems resolved with rigorous big-O optimization metrics'
  ];

  return (
    <section 
      id="resume-cta" 
      className="bg-black text-white py-20 px-6 md:px-12 lg:px-20 border-b border-neutral-900 relative overflow-hidden"
    >
      {/* Editorial geometric design block behind */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-[#F6B436]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto bg-neutral-950 rounded-2xl border-2 border-neutral-800 p-8 md:p-12 relative z-10 flex flex-col lg:flex-row justify-between items-center gap-10">
        
        {/* Left narrative info */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#F6B436] text-black rounded">
              <Award className="w-5 h-5" />
            </span>
            <span className="font-mono text-[10px] text-[#F6B436] font-bold tracking-widest uppercase">
              CREDENTIALS RECORD // RECRUITER DESK
            </span>
          </div>

          <h3 className="font-display font-black text-2xl md:text-4xl text-white tracking-tight uppercase leading-tight">
            Review the Comprehensive Engineering Dossier
          </h3>

          <p className="font-sans text-neutral-400 text-xs md:text-sm leading-relaxed max-w-xl">
            Download or view my detailed curriculum vitae covering specific algorithm benchmarks, project topologies, past code completions, academic metrics, and deep-learning certifications.
          </p>

          <ul className="space-y-3 font-sans text-xs text-neutral-300">
            {highlights.map((item, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#F6B436] mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right download action widget */}
        <div className="w-full lg:w-auto text-center flex flex-col justify-center items-center bg-neutral-900 p-8 rounded-xl border border-neutral-800 space-y-4 shadow-xl min-w-[280px]">
          <FileText className="w-12 h-12 text-[#F6B436] animate-pulse" />
          
          <div className="space-y-1">
            <span className="font-mono text-[9px] text-neutral-500 block uppercase">File Format: PDF</span>
            <span className="font-sans font-bold text-sm text-white">Sadhuram_Agarwal_Resume</span>
          </div>

          <a 
            href="https://drive.google.com/file/d/11qLmdcbC6mLHQKfFKP15AO-aJ9Dc2hQr/view"
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full flex items-center justify-center gap-2 py-3 px-5 bg-[#F6B436] hover:bg-[#EAA11A] text-black font-sans font-extrabold text-xs tracking-wider rounded-lg border border-black shadow-[2px_2px_0px_#000000] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
          >
            <span>VIEW RESUME</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <p className="font-mono text-[8.5px] text-neutral-600 uppercase">
            SECURE Google Drive LINK
          </p>
        </div>

      </div>
    </section>
  );
}
