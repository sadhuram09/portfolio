import React, { useState } from 'react';
import { Cpu, Code, Layers, Cloud, Sparkles, Star, ChevronDown, CheckCircle } from 'lucide-react';

export default function TechStack() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const categories = [
    {
      id: 'ai_ml',
      title: 'AI / ML ARCHITECTURE',
      icon: Cpu,
      bgColor: 'bg-amber-50',
      borderColor: 'border-[#F6B436]/40',
      items: [
        { name: 'LangGraph', level: 'Expert', desc: 'Complex, cycle-heavy multi-agent graph flows' },
        { name: 'LangChain', level: 'Expert', desc: 'Context stitching, memory managers, & prompt engineering' },
        { name: 'XGBoost', level: 'Advanced', desc: 'High-precision structured data classification' },
        { name: 'Scikit-Learn', level: 'Advanced', desc: 'Predictive data modeling, pipeline curation, clustering' },
        { name: 'SHAP', level: 'Advanced', desc: 'Model explainability, local/global feature importance parsing' },
        { name: 'Gemini 2.5 Flash', level: 'Expert', desc: 'Multimodal processing, streaming token generation, speed optimization' },
        { name: 'Groq Llama', level: 'Advanced', desc: 'Ultra-low latency model deployment & inference scaling' }
      ]
    },
    {
      id: 'backend_cloud',
      title: 'BACKEND & CLOUD SYSTEMS',
      icon: Cloud,
      bgColor: 'bg-stone-100',
      borderColor: 'border-neutral-300',
      items: [
        { name: 'FastAPI', level: 'Expert', desc: 'Asynchronous RESTful APIs with Pydantic validation' },
        { name: 'Flask', level: 'Advanced', desc: 'Lightweight routing & local machine learning micro-servers' },
        { name: 'Node.js', level: 'Advanced', desc: 'Secure asynchronous application gateway and I/O processes' },
        { name: 'Google Cloud', level: 'Advanced', desc: 'Serverless Cloud Run, API orchestration, persistent memory' },
        { name: 'AWS EC2', level: 'Advanced', desc: 'Scalable cloud computing instances and virtual private configurations' },
        { name: 'Vercel', level: 'Expert', desc: 'Edge processing, autonomous frontend deployment Pipelines' }
      ]
    },
    {
      id: 'frontend',
      title: 'FRONTEND DEVELOPMENT',
      icon: Layers,
      bgColor: 'bg-stone-50',
      borderColor: 'border-neutral-300',
      items: [
        { name: 'React', level: 'Expert', desc: 'Single-page architectures, custom state hooks, fluid rendering' },
        { name: 'Tailwind CSS', level: 'Expert', desc: 'Modern responsive utility designs and elegant typography layouts' },
        { name: 'Vite', level: 'Expert', desc: 'Blazing fast bundle resolution and client hot asset builds' },
        { name: 'Framer Motion', level: 'Advanced', desc: 'Rich fluid micro-interactions, spring animations' },
        { name: 'Three.js', level: 'Intermediate', desc: 'Direct WebGL hardware canvas render structures' },
        { name: 'D3.js', level: 'Advanced', desc: 'High-fidelity dynamic charting of large data sets' }
      ]
    },
    {
      id: 'languages',
      title: 'CORE LANGUAGES',
      icon: Code,
      bgColor: 'bg-zinc-100/60',
      borderColor: 'border-neutral-400/30',
      items: [
        { name: 'Python', level: 'Expert', desc: 'Scientific computations, agent definitions, pipeline training' },
        { name: 'C++', level: 'Advanced', desc: 'High-performance computing and complex data structures' },
        { name: 'JavaScript', level: 'Advanced', desc: 'Full-stack event loops, network payloads, API routing' }
      ]
    }
  ];

  return (
    <section 
      id="tech-stack"
      className="bg-[#F6F3EE] py-24 px-6 md:px-12 lg:px-20 border-b border-[#D8D4CC] relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/3 w-[1px] h-full bg-[#D8D4CC]/40 pointer-events-none" />
      <div className="absolute top-0 right-1/3 w-[1px] h-full bg-[#D8D4CC]/40 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#D8D4CC] mb-16">
          <div className="max-w-lg space-y-3">
            <span className="font-mono text-[10px] tracking-widest text-[#000000] font-bold uppercase block border-l-2 border-[#F6B436] pl-2.5">
              // TECHNICAL STACK UNDER FIRE
            </span>
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-black tracking-tight leading-none uppercase">
              THE ARSENAL
            </h2>
            <p className="font-sans text-[#444444] text-xs md:text-sm font-medium">
              A curated catalog of verified technologies used daily to create robust multi-agent systems and low-overhead server layers.
            </p>
          </div>

          <div className="text-right font-mono text-[10px] text-neutral-500">
            <span>SAD_CORE_ENG_V2.0 // STABLE</span>
          </div>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {categories.map((cat) => {
            const CatIcon = cat.icon;
            return (
              <div 
                key={cat.id}
                className="bg-white rounded-2xl border-2 border-black shadow-[4px_4px_0px_#000000] overflow-hidden transition-all hover:translate-x-0.5 hover:translate-y-0.5"
              >
                {/* Visual block header */}
                <div className="flex items-center gap-3 bg-black text-white p-4 font-display font-bold tracking-tight text-sm uppercase">
                  <div className="p-1 px-1.5 bg-[#F6B436] text-black rounded text-xs">
                    <CatIcon className="w-4 h-4" />
                  </div>
                  <span>{cat.title}</span>
                </div>

                {/* List items with interactive hover descriptive details */}
                <div className="p-5 divide-y divide-neutral-100 font-sans">
                  {cat.items.map((item, index) => (
                    <div 
                      key={index}
                      onMouseEnter={() => setHoveredTech(item.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                      className="py-3.5 flex flex-col md:flex-row md:items-start justify-between gap-2 first:pt-0 last:pb-0 transition-colors group relative"
                    >
                      {/* Left: Name and descriptions */}
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-xs tracking-wide text-black group-hover:text-[#F6B436] transition-colors">
                            {item.name}
                          </span>
                          <span className="text-[8px] font-mono font-bold px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-500 border border-neutral-200 uppercase">
                            {item.level}
                          </span>
                        </div>
                        <p className="text-xs text-[#444444] max-w-md font-medium leading-relaxed group-hover:text-black transition-colors">
                          {item.desc}
                        </p>
                      </div>

                      {/* Right: Quick Checkmark indicator */}
                      <div className="flex items-center self-start md:self-center">
                        <CheckCircle className={`w-4 h-4 text-emerald-500 transition-opacity duration-300 ${hoveredTech === item.name ? 'opacity-100' : 'opacity-20'}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
