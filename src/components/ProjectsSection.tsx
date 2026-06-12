import React from 'react';
import { Github, ExternalLink, ArrowRight, Star, Cpu, Terminal, Sparkles, Check } from 'lucide-react';
import { 
  VentureScopeVisualizer, 
  AtlasVisualizer, 
  DealmindVisualizer, 
  VaaniSevaVisualizer 
} from './InteractiveBanner';

export default function ProjectsSection() {
  const marqueeItems = Array.from({ length: 15 }, () => 'PROJECTS · ').join('');

  const projects = [
    {
      id: 'venture-scope',
      num: '01',
      title: 'VENTURE SCOPE',
      category: 'AI VENTURE CAPITAL CAPABILITIES',
      description: 'AI-powered Venture Capital Due Diligence Platform. Seven specialized, autonomous AI agents collaborate in a complex graph structure to digest startup filings, TAM projections, financial balance sheets, and team pedigrees to generate high-fidelity, investment-ready, structured memos in ~40 seconds.',
      tags: ['LangGraph', 'Gemini 2.5 Flash', 'FastAPI', 'Multi-Agent Network', 'D3.js', 'Investment Memos'],
      bullets: [
        'Organizes 7 distinct AI agents handling bottom-up Market Analysis, Software Architecture Audits, Unit Economics validation, Risk Modeling, and Synthesis.',
        'Saves up to 18 hours of human due diligence tracking per seed ticket, generating uniform investment reviews securely.',
        'Interactive simulation below processes actual mockups on live requests instantly.'
      ],
      github: 'https://github.com/sadhuram09/venture-scope',
      live: 'https://venture-scope-five.vercel.app/',
      visualizer: <VentureScopeVisualizer />
    },
    {
      id: 'atlas',
      num: '02',
      title: 'ATLAS ENGINE',
      category: 'AUTONOMOUS SELF-HEALING SYSTEM',
      description: 'The smart AI engine powering DesignPro. Utilizes a high-end, multi-layered autonomous agent framework where internal sub-agents continuously write, execute tests, evaluate exceptions, isolate bugs, and apply optimal therapeutic patches recursively to heal their own output on active production runs.',
      tags: ['LangChain', 'Node.js', 'Self-Healing Loop', 'Diagnostics', 'Regression Specs', 'Continuous Integration'],
      bullets: [
        'Implements continuous active verification loops with Writer, Tester, and Healing agents acting in unison.',
        'Successfully isolates compile and runtime exceptions, validating fix compliance in secondary staging areas.',
        'Witness the live code-healing simulation below to understand active healing operations.'
      ],
      github: 'https://github.com/sadhuram09/atlas',
      live: 'https://atlas-omega-two.vercel.app/',
      visualizer: <AtlasVisualizer />
    },
    {
      id: 'dealmind-ai',
      num: '03',
      title: 'DEALMIND AI',
      category: 'CRM INTELLIGENCE ENGINE',
      description: 'Enterprise Sales Intelligence Platform equipped with long-horizon persistent semantic memory and custom CascadeFlow semantic query routing. Intelligently digests messy prospect conversations, enterprise contractual obligations, and compliance standards, routing inbound sales inquiries to exact vector clusters.',
      tags: ['CascadeFlow', 'Semantic Memory', 'Vector Embeddings', 'Enterprise CRM', 'Node Graph Mapping'],
      bullets: [
        'Eliminated query loss via Cascaded fallback memory lookups that scale from localized parameters up to global compliance files.',
        'Persistent database memory retains key buyer behaviors, contract milestones, and legal agreements.',
        'Demonstrated live graph memory traces and semantic lookup routing below.'
      ],
      github: 'https://github.com/sadhuram09/dealmind-ai',
      live: 'https://dealmind-ai.vercel.app/',
      visualizer: <DealmindVisualizer />
    },
    {
      id: 'vaani-seva',
      num: '04',
      title: 'VAANI SEVA',
      category: 'MULTILINGUAL CONTEXT VOICE AI',
      description: 'Voice-first multi-dialect AI social welfare routing assistant built specifically for rural populations. Combines fast XGBoost classifier schemas to parse user eligibility, maps feature explanations via SHAP calculations, and uses Gemini 2.5 Flash as an empathetic vocal synthesizer in multiple regional Indian languages.',
      tags: ['XGBoost', 'SHAP Explainability', 'Gemini 2.5 Flash', 'Multilingual Speech-to-Speech', 'Rural Welfare'],
      bullets: [
        'First-place worthy national scale hackathon prototype serving agrarian and remote communities.',
        'Explains highly complex state and federal welfare claim classifications in local dialects including Hindi, Kannada, and Bengali.',
        'Interactive speech telephony dashboard below demonstrates multi-dialect vocal outputs.'
      ],
      github: 'https://github.com/amanshekhar0/hack2skill',
      live: 'https://vaaniseva.vercel.app/',
      visualizer: <VaaniSevaVisualizer />
    }
  ];

  return (
    <section 
      id="projects" 
      className="bg-[#111111] text-white py-24 relative overflow-hidden"
    >


      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-xl space-y-4 mb-20">
          <span className="font-mono text-xs tracking-widest text-[#F6B436] uppercase font-bold block">
            // RECRUITER-WORTHY CORE PROJECTS
          </span>
          <h2 className="font-display font-black text-4xl md:text-6xl text-white tracking-tight leading-none uppercase">
            LIVE SYSTEMS
          </h2>
          <p className="font-sans text-neutral-400 text-xs md:text-sm">
            Interactive system sandboxes demonstrating complete engineering execution. Toggle, trigger, and explore the neural nodes of each platform right on this page.
          </p>
        </div>

        {/* Stacked Project List */}
        <div className="space-y-32">
          {projects.map((proj, idx) => (
            <div 
              key={proj.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch border-t border-neutral-800/80 pt-16"
            >
              {/* Left Side: Meta Description & Features (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                
                <div className="space-y-4">
                  {/* Number & Category */}
                  <div className="flex items-center gap-3">
                    <span className="font-display font-black text-4xl text-[#F6B436] tracking-tighter">
                      {proj.num}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest text-neutral-500 font-bold uppercase">
                      {proj.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight uppercase">
                    {proj.title}
                  </h3>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="font-mono text-[9px] font-semibold text-neutral-300 bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Narrative description */}
                  <p className="font-sans text-neutral-400 text-xs md:text-sm leading-relaxed pt-2">
                    {proj.description}
                  </p>

                  {/* Technical Breakdown Highlights */}
                  <div className="space-y-2 pt-4 border-t border-neutral-900">
                    <span className="font-mono text-[9px] text-[#F6B436] font-bold block uppercase tracking-wider">// TECHNICAL ACHIEVEMENTS:</span>
                    <ul className="space-y-2 text-xs text-neutral-300 font-sans">
                      {proj.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* External Action Controls */}
                <div className="flex items-center gap-4 pt-4">
                  <a 
                    href={proj.github}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-neutral-900 hover:bg-neutral-800 text-white rounded-lg border border-neutral-800 text-xs font-mono font-bold transition-all shadow-md hover:text-[#F6B436]"
                  >
                    <Github className="w-4 h-4" />
                    <span>SOURCE_CODE</span>
                  </a>

                  <a 
                    href={proj.live}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#F6B436] hover:bg-[#EAA11A] text-black rounded-lg text-xs font-mono font-black transition-all shadow-md"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>LIVE_PROD</span>
                  </a>
                </div>

              </div>

              {/* Right Side: Interactive Live Visualizer (7 cols) */}
              <div className="lg:col-span-7 flex items-center">
                {proj.visualizer}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
