import React, { useState, useEffect } from 'react';
import { 
  Play, CheckCircle, AlertCircle, ArrowRight, Database, 
  Search, Users, TrendingUp, ShieldAlert, Volume2, Cpu, 
  Layers, Send, RefreshCw, FileText, Code, Network, Brain, 
  Terminal, Sparkles, Check, AlertTriangle, HelpCircle
} from 'lucide-react';

// ==========================================
// 1. VENTURE SCOPE VISUALIZER
// ==========================================
export function VentureScopeVisualizer() {
  const [isRunning, setIsRunning] = useState(false);
  const [activeAgent, setActiveAgent] = useState(-1);
  const [completedAgents, setCompletedAgents] = useState<number[]>([]);
  const [memoResult, setMemoResult] = useState<boolean>(false);
  const [selectedStartup, setSelectedStartup] = useState('AeroCrop');

  const startups = {
    AeroCrop: {
      name: 'AeroCrop Systems',
      industry: 'AgriTech & Autonomous Hardware',
      pitch: 'Deploying autonomous AI drones for precision fertilizer delivery and high-resolution crop healthcare diagnostics.',
      metrics: 'MRR: $42K | YoY Growth: 320% | LTV/CAC: 4.8x',
    },
    HoloHealth: {
      name: 'HoloHealth AR',
      industry: 'Digital Health & Computer Vision',
      pitch: 'AR headset applications paired with real-time computer vision to guide physical therapy patients through orthopedic rehabilitation.',
      metrics: 'MRR: $18K | YoY Growth: 190% | Churn: < 1.2%',
    },
    StellarLogistics: {
      name: 'StellarLogistics',
      industry: 'Supply Chain AI Intelligence',
      pitch: 'Applying predictive reinforcement learning to route multi-modal shipping fleets, shaving 18% off container transit overhead.',
      metrics: 'MRR: $124K | YoY Growth: 145% | Grid Coverage: Global',
    }
  };

  const agents = [
    { name: '1. Market Size Analyst', desc: 'Queries target sectors, calculates bottom-up TAM/SAM/SOM.', icon: Search },
    { name: '2. Tech Due-Diligence', desc: 'Audits software architecture, dependency overhead, and safety.', icon: Code },
    { name: '3. Financial Auditor', desc: 'Validates unit economics, burn rate projections, and LTV/CAC ratios.', icon: TrendingUp },
    { name: '4. Founder Profiler', desc: 'Assesses founder-market fit, team pedigree, and historical execution.', icon: Users },
    { name: '5. IP & Risk Estimator', desc: 'Checks regulatory blockages, litigation histories, and patent claims.', icon: ShieldAlert },
    { name: '6. Growth Predictor', desc: 'Models scalability, target acquisition costs, and market defensibility.', icon: Layers },
    { name: '7. Synthesis Engine', desc: 'Collates agent insights, structures investment thesis and score.', icon: FileText },
  ];

  const runSimulation = () => {
    setIsRunning(true);
    setMemoResult(false);
    setCompletedAgents([]);
    setActiveAgent(0);
  };

  useEffect(() => {
    if (!isRunning) return;

    if (activeAgent < agents.length) {
      const timer = setTimeout(() => {
        setCompletedAgents(prev => [...prev, activeAgent]);
        setActiveAgent(prev => prev + 1);
      }, 700);
      return () => clearTimeout(timer);
    } else {
      setIsRunning(false);
      setActiveAgent(-1);
      setMemoResult(true);
    }
  }, [isRunning, activeAgent]);

  // Use the typed startups keys for indexing
  const currentStartup = startups[selectedStartup as keyof typeof startups];

  return (
    <div className="w-full bg-[#111111] text-white p-6 md:p-8 rounded-2xl border border-neutral-800 font-sans shadow-2xl relative overflow-hidden">
      {/* Background Grid Lines */}
      <div className="absolute inset-0 bg-radial-[circle_at_30%_30%] from-neutral-900 via-transparent to-transparent opacity-50 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-800 mb-6 relative z-10">
        <div>
          <span className="inline-block text-[10px] uppercase tracking-widest text-[#F6B436] font-mono border border-[#F6B436]/40 px-2 py-0.5 rounded mb-2">
            Interactive Agent Engine
          </span>
          <h4 className="text-xl font-display font-bold text-white tracking-tight">VENTURE SCOPE VC SIMULATOR</h4>
          <p className="text-xs text-neutral-400 mt-1">Simulating a 7-agent automated investment due diligence audit cycle.</p>
        </div>

        {/* Startup Selector */}
        <div className="flex flex-wrap gap-2">
          {Object.keys(startups).map((key) => (
            <button
              key={key}
              onClick={() => {
                if (!isRunning) {
                  setSelectedStartup(key);
                  setMemoResult(false);
                }
              }}
              disabled={isRunning}
              className={`px-3 py-1 text-xs rounded border transition-all ${
                selectedStartup === key
                  ? 'bg-[#F6B436] text-black border-[#F6B436] font-medium'
                  : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-700 disabled:opacity-50'
              }`}
            >
              {startups[key as keyof typeof startups].name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Core Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
        {/* Startup Info Screen (2 cols) */}
        <div className="lg:col-span-2 flex flex-col justify-between bg-neutral-950 p-5 rounded-xl border border-neutral-800/80 font-mono text-xs">
          <div>
            <div className="flex justify-between items-center text-[10px] text-neutral-500 pb-3 border-b border-neutral-900">
              <span>TARGET BRIEF</span>
              <span className="text-[#F6B436]">● READY FOR TESTING</span>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <span className="text-neutral-500 uppercase block text-[9px]">Startup Entity:</span>
                <span className="text-white text-sm font-sans font-semibold tracking-wide">{currentStartup.name}</span>
              </div>
              <div>
                <span className="text-neutral-500 uppercase block text-[9px]">Sectors & Tech:</span>
                <span className="text-white font-sans">{currentStartup.industry}</span>
              </div>
              <div>
                <span className="text-neutral-500 uppercase block text-[9px]">Elevator Pitch:</span>
                <p className="text-neutral-300 font-sans leading-relaxed text-xs mt-1">{currentStartup.pitch}</p>
              </div>
              <div>
                <span className="text-neutral-500 uppercase block text-[9px]">Verified Metrics:</span>
                <span className="text-neutral-300 text-[11px] bg-neutral-900 border border-neutral-800 px-2 py-1 rounded inline-block mt-1 font-mono text-xs text-emerald-400">
                  {currentStartup.metrics}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              onClick={runSimulation}
              disabled={isRunning}
              className="w-full flex items-center justify-center gap-2 bg-[#F6B436] text-black hover:bg-[#EAA11A] transition-all font-sans font-semibold py-3 px-4 rounded-lg shadow-lg disabled:bg-neutral-800 disabled:text-neutral-500 cursor-pointer"
            >
              {isRunning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>AUDITING STARTUP...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-black" />
                  <span>RUN DEEP VC ANALYSIS</span>
                </>
              )}
            </button>
            <p className="text-[10px] text-center text-neutral-500 mt-2">
              Runs 7 local agent sub-routines back-to-back.
            </p>
          </div>
        </div>

        {/* Live Execution Board (3 cols) */}
        <div className="lg:col-span-3 flex flex-col justify-between bg-neutral-950 p-5 rounded-xl border border-neutral-800/80">
          {!memoResult && !isRunning && (
            <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center p-6 bg-neutral-950 rounded-lg">
              <Brain className="w-12 h-12 text-neutral-700 animate-pulse mb-3" />
              <p className="text-sm font-mono text-neutral-400">Agent Co-Processors Standing By</p>
              <p className="text-xs text-neutral-600 max-w-sm mt-1">
                Trigger the deep analysis above to trace raw multi-agent reasoning, data validation, and automated investment thesis generation.
              </p>
            </div>
          )}

          {/* Running State Tracker */}
          {isRunning && (
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] font-mono text-neutral-500 pb-2 border-b border-neutral-900">
                <span>SIMULATED MULTI-AGENT LOGS</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                  PROCESSING (40S REAL-TIME / SIMPED TO 5S)
                </span>
              </div>

              <div className="space-y-2 h-[260px] overflow-y-auto scrollbar-thin text-xs font-mono pr-2">
                {agents.map((agent, idx) => {
                  const AgentIcon = agent.icon;
                  const isCompleted = completedAgents.includes(idx);
                  const isActive = activeAgent === idx;

                  return (
                    <div 
                      key={idx}
                      className={`p-2 rounded border transition-all duration-300 flex items-start gap-3 ${
                        isActive 
                        ? 'bg-[#F6B436]/10 border-[#F6B436] text-white' 
                        : isCompleted 
                        ? 'bg-neutral-900/40 border-neutral-800 text-neutral-400' 
                        : 'bg-transparent border-transparent opacity-30 text-neutral-600'
                      }`}
                    >
                      <div className={`p-1 rounded ${isActive ? 'bg-[#F6B436] text-black' : isCompleted ? 'bg-neutral-800 text-emerald-400' : 'bg-neutral-900'}`}>
                        {isCompleted ? <Check className="w-3 h-3" /> : <AgentIcon className="w-3 h-3" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <span className={`font-semibold ${isActive ? 'text-[#F6B436]' : isCompleted ? 'text-neutral-300' : ''}`}>
                            {agent.name}
                          </span>
                          {isActive && <span className="text-[9px] uppercase tracking-wide px-1 bg-[#F6B436] text-black rounded font-bold animate-pulse">active</span>}
                        </div>
                        <p className="text-[10px] text-neutral-400 mt-0.5">{agent.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Finished Result Showcase */}
          {memoResult && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex justify-between items-center text-[10px] font-mono text-neutral-500 pb-2 border-b border-neutral-900">
                <span>GENERATED DUE DILIGENCE INVESTMENT MEMO</span>
                <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  MEMO COMPILED
                </span>
              </div>

              <div className="bg-neutral-900/60 p-4 rounded-lg border border-neutral-800 space-y-4 max-h-[260px] overflow-y-auto font-sans text-xs">
                <div className="flex justify-between items-start pb-3 border-b border-neutral-800">
                  <div>
                    <h5 className="text-sm font-semibold tracking-tight text-white mb-0.5">MEMO: {currentStartup.name}</h5>
                    <p className="text-[10px] font-mono text-neutral-400">STG-1 SEED EVALUATION REPORT</p>
                  </div>
                  <div className="text-right">
                    <span className="p-1 px-2.5 bg-emerald-950 text-emerald-300 border border-emerald-800 rounded font-mono text-xs font-bold font-semibold">
                      INVESTMENT SCORE: {selectedStartup === 'AeroCrop' ? '8.8/10' : selectedStartup === 'HoloHealth' ? '7.9/10' : '8.4/10'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 font-sans leading-relaxed text-neutral-300">
                  <div>
                    <h6 className="text-[10px] font-mono font-bold text-[#F6B436] uppercase tracking-wider">1. KEY INVESTMENT THESIS</h6>
                    <p className="mt-1">
                      {selectedStartup === 'AeroCrop' 
                        ? 'AeroCrop resolves critical labor shortages and agricultural water deficits via precise algorithmic droplet disbursement, demonstrating world-class early validation.'
                        : selectedStartup === 'HoloHealth'
                        ? 'Combines real-time pose tracking with compliance feedback loops, decreasing orthopedist burden and addressing massive scale home recovery markets.'
                        : 'Resolves systemic backhaul waste using real-time dynamic logistics matching. High initial contract security limits downside risk.'
                      }
                    </p>
                  </div>

                  <div>
                    <h6 className="text-[10px] font-mono font-bold text-[#F6B436] uppercase tracking-wider">2. AGENT EVALUATION NOTES</h6>
                    <ul className="list-disc pl-4 mt-1 space-y-1 text-neutral-400 text-[11px]">
                      <li><strong className="text-white">Market TAM:</strong> Strong tailwinds; CAGR predicted at over 22% over next 4 fiscal years.</li>
                      <li><strong className="text-white">Technical Risk:</strong> Low architectural debt. Tested multi-agent platform verifies clean API encapsulation.</li>
                      <li><strong className="text-white">Regulatory/IP:</strong> Clear trademark path; pending cloud processing utility patents logged in Q1.</li>
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-neutral-800 flex justify-between text-[10px] font-mono text-neutral-500">
                    <span>Generated in 0.42s (Simulated pipeline)</span>
                    <span className="text-[#F6B436] font-semibold flex items-center gap-1 cursor-pointer hover:underline">
                      View Raw Memo Output <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ==========================================
// 2. ATLAS BACKEND VISUALIZER
// ==========================================
export function AtlasVisualizer() {
  const [stage, setStage] = useState<'idle' | 'writing' | 'testing' | 'verifying' | 'fixing' | 'success'>('idle');
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [codeContent, setCodeContent] = useState<string>(
    `// Designing automated custom-rendering module\nfunction renderTemplate(spec) {\n  const markup = spec.layout.sections.map(sec => {\n    return \`<div>\${sec.body}</div>\`;\n  });\n  return markup.join('\\n');\n}`
  );

  const startSelfHealingLoop = () => {
    setStage('writing');
    setConsoleLogs(['[system] Initializing Atlas autonomous loop...', '[writer] Analyzing requirement: "Design dynamic custom layout renderer"']);
  };

  useEffect(() => {
    if (stage === 'idle') return;

    if (stage === 'writing') {
      const timer = setTimeout(() => {
        setConsoleLogs(prev => [
          ...prev,
          '[writer] Drafting renderTemplate in main.js...',
          '[writer] Module exported. Passing to test suite.'
        ]);
        setStage('testing');
      }, 1000);
      return () => clearTimeout(timer);
    }

    if (stage === 'testing') {
      const timer = setTimeout(() => {
        setConsoleLogs(prev => [
          ...prev,
          '[tester] Running 3 unit specs on input scenarios...',
          '❌ TEST FAIL: Cannot read properties of undefined (reading \'sections\')',
          '[tester] Root cause: Input spec without layout property causes hard crash.'
        ]);
        setStage('verifying');
      }, 1200);
      return () => clearTimeout(timer);
    }

    if (stage === 'verifying') {
      const timer = setTimeout(() => {
        setConsoleLogs(prev => [
          ...prev,
          '[verifier] Validating crash vector... Flagging unsafe mapping.',
          '[verifier] Recommending conditional styling guard & safe default variables.',
          '[verifier] Redirecting failure stream to diagnostic self-healer.'
        ]);
        setStage('fixing');
      }, 1200);
      return () => clearTimeout(timer);
    }

    if (stage === 'fixing') {
      const timer = setTimeout(() => {
        setCodeContent(
          `// Designing automated custom-rendering module (Atlas Healed ✔)\nfunction renderTemplate(spec = {}) {\n  // Added full safety fallback layers\n  const sections = spec?.layout?.sections || [];\n  const markup = sections.map(sec => {\n    return \`<div>\${sec?.body || ''}</div>\`;\n  });\n  return markup.join('\\n');\n}`
        );
        setConsoleLogs(prev => [
          ...prev,
          '[healer] Applying syntactic healing patch...',
          '[healer] Injecting optional chaining (?.) and default payload variables.',
          '[tester] Re-triggering suite... 3/3 specs passed!',
          '[system] Continuous integration build successful (released).'
        ]);
        setStage('success');
      }, 1400);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const resetAll = () => {
    setStage('idle');
    setCodeContent(`// Designing automated custom-rendering module\nfunction renderTemplate(spec) {\n  const markup = spec.layout.sections.map(sec => {\n    return \`<div>\${sec.body}</div>\`;\n  });\n  return markup.join('\\n');\n}`);
    setConsoleLogs([]);
  };

  return (
    <div className="w-full bg-[#111111] text-white p-6 md:p-8 rounded-2xl border border-neutral-800 font-sans shadow-2xl relative overflow-hidden">
      {/* Editorial aesthetic cues */}
      <div className="absolute top-0 right-0 p-4 border-l border-b border-neutral-800 text-[9px] font-mono text-neutral-500 tracking-wider">
        CORE BUILDER // ML LOOP
      </div>

      <div className="pb-6 border-b border-neutral-800 mb-6 max-w-lg">
        <span className="inline-block text-[10px] uppercase tracking-widest text-[#F6B436] font-mono border border-[#F6B436]/40 px-2 py-0.5 rounded mb-2">
          Autonomous Code-Healing Visualizer
        </span>
        <h4 className="text-xl font-display font-bold text-white tracking-tight">ATLAS ENGINE ENVIRONMENT</h4>
        <p className="text-xs text-neutral-400 mt-1">
          A demonstration of our custom core write-test-assess-fix automated pipeline.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Side: Code block display (7 cols) */}
        <div className="lg:col-span-7 flex flex-col bg-[#050505] rounded-xl border border-neutral-800 overflow-hidden font-mono text-[11px] md:text-xs">
          <div className="flex justify-between items-center bg-neutral-900 px-4 py-2 text-[10px] text-neutral-400 border-b border-neutral-800">
            <span className="flex items-center gap-1.5 font-bold">
              <span className={`w-2 h-2 rounded-full ${stage === 'success' ? 'bg-emerald-500' : stage === 'idle' ? 'bg-neutral-600' : 'bg-[#F6B436] animate-pulse'}`} />
              active_renderer.js
            </span>
            <span className="text-[10px] text-neutral-500">ECMAScript Modules</span>
          </div>

          <div className="p-4 flex-1 min-h-[180px] bg-neutral-950 font-mono text-neutral-300 leading-relaxed overflow-x-auto whitespace-pre">
            {codeContent}
          </div>

          <div className="p-3 bg-neutral-900/60 border-t border-neutral-800 flex justify-between items-center">
            <span className="text-[10px] text-neutral-500 flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5 text-[#F6B436]" /> Agent Scripting Console
            </span>
            {stage === 'success' && (
              <span className="text-emerald-400 text-[10px] flex items-center gap-1 font-bold">
                <CheckCircle className="w-3.5 h-3.5" /> CODE HEALED
              </span>
            )}
          </div>
        </div>

        {/* Right Side: Log terminal (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#080808] p-4 rounded-xl border border-neutral-800 min-h-[260px] font-mono text-xs">
          <div className="flex justify-between items-center text-[10px] text-neutral-500 pb-2 border-b border-neutral-900">
            <span>ATLAS ORCHESTRATION PIPELINE</span>
            <span className="text-neutral-400 uppercase">{stage}</span>
          </div>

          <div className="flex-1 my-3 overflow-y-auto space-y-1.5 pr-1 max-h-[160px] scrollbar-thin text-[11px] text-neutral-400 leading-relaxed">
            {consoleLogs.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-neutral-600 p-2 pt-6">
                <Terminal className="w-8 h-8 text-neutral-800 mb-2" />
                <p>Pipeline Offline</p>
                <p className="text-[10px] text-neutral-700 mt-0.5">Click trigger above code workspace container to cycle.</p>
              </div>
            ) : (
              consoleLogs.map((log, index) => {
                let colorClass = 'text-neutral-400';
                if (log.startsWith('❌')) colorClass = 'text-rose-500 font-semibold bg-rose-950/20 px-1.5 py-0.5 rounded border border-rose-900/40 inline-block w-full';
                else if (log.startsWith('[writer]')) colorClass = 'text-blue-400';
                else if (log.startsWith('[tester]')) colorClass = 'text-amber-400';
                else if (log.startsWith('[verifier]')) colorClass = 'text-purple-400';
                else if (log.startsWith('[healer]')) colorClass = 'text-pink-400';
                else if (log.includes('passed') || log.includes('successful')) colorClass = 'text-emerald-400 font-semibold bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-900/40 inline-block w-full';

                return (
                  <div key={index} className={colorClass}>
                    {log}
                  </div>
                );
              })
            )}
          </div>

          <div className="pt-2 border-t border-neutral-900 flex gap-2">
            {stage === 'idle' ? (
              <button
                onClick={startSelfHealingLoop}
                className="w-full flex items-center justify-center gap-1 px-4 py-2.5 bg-[#F6B436] hover:bg-[#EAA11A] text-black font-sans font-semibold rounded text-xs tracking-wide transition-all cursor-pointer shadow-lg"
              >
                <Sparkles className="w-4 h-4 fill-black" />
                <span>EXECUTE AUTO-HEAL LOOP</span>
              </button>
            ) : (
              <button
                onClick={resetAll}
                className="w-full flex items-center justify-center gap-1 px-4 py-2.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 font-sans font-semibold rounded text-xs tracking-wide transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>RESET WORKSPACE</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


// ==========================================
// 3. DEALMIND AI VISUALIZER
// ==========================================
export function DealmindVisualizer() {
  const [activeQueryId, setActiveQueryId] = useState<string | null>(null);
  const [routingFlow, setRoutingFlow] = useState<string[]>([]);
  const [activeNodes, setActiveNodes] = useState<string[]>([]);
  const [retrievedMemories, setRetrievedMemories] = useState<string[]>([]);

  const queries = [
    {
      id: 'compliance',
      text: 'Does your solution conform to strict GDPR & HIPAA secure protocols?',
      routing: ['CascadeFlow Router', 'Security Classifier', 'Semantic Memory Stack', 'SLA Registry'],
      memories: ['Policy Manual Sec-4: Strict customer encryption', 'SLA-102: HIPAA business associate agreement protocol', 'GDPR-EU: Zero-knowledge compliance audit cert v2'],
    },
    {
      id: 'price',
      text: 'What pricing thresholds apply to teams scaling past 500 members?',
      routing: ['CascadeFlow Router', 'Commercial Classifier', 'Contract Index Database', 'Enterprise Terms Sheet'],
      memories: ['Standard Volume Tier-6: 501-1000 user seats standard rate sheet', 'Custom Contract: volume discounts at 500+ capped at 18% annual scale'],
    },
    {
      id: 'sla',
      text: 'What compensation mechanisms trigger if server uptime registers below 99.9%?',
      routing: ['CascadeFlow Router', 'Support Classifier', 'SLA Registry', 'Finance Reconciliation Grid'],
      memories: ['SLA-Sec-8: Guaranteed uptime 99.95%', 'Reimbursement Guideline: 1.5x credit multiplier for downtime exceeds 120 minutes continuous'],
    }
  ];

  const triggerQueryAnalysis = (qId: string) => {
    setActiveQueryId(qId);
    setRoutingFlow([]);
    setActiveNodes([]);
    setRetrievedMemories([]);

    const query = queries.find(q => q.id === qId);
    if (!query) return;

    // Simulate pipeline traversal
    query.routing.forEach((node, idx) => {
      setTimeout(() => {
        setRoutingFlow(prev => [...prev, `[route] Traversed -> ${node}`]);
        setActiveNodes(prev => [...prev, node]);
      }, (idx + 1) * 350);
    });

    setTimeout(() => {
      setRetrievedMemories(query.memories);
    }, (query.routing.length + 1) * 350);
  };

  const nodesList = ['CascadeFlow Router', 'Security Classifier', 'Commercial Classifier', 'Support Classifier', 'Semantic Memory Stack', 'SLA Registry', 'Contract Index Database'];

  return (
    <div className="w-full bg-[#111111] text-white p-6 md:p-8 rounded-2xl border border-neutral-800 font-sans shadow-2xl relative overflow-hidden">
      <div className="pb-6 border-b border-neutral-800 mb-6">
        <span className="inline-block text-[10px] uppercase tracking-widest text-[#F6B436] font-mono border border-[#F6B436]/40 px-2 py-0.5 rounded mb-2">
          CascadeFlow Semantic Visualizer
        </span>
        <h4 className="text-xl font-display font-bold text-white tracking-tight">DEALMIND ARCHITECTURE PIPELINE</h4>
        <p className="text-xs text-neutral-400 mt-1">
          Interactive semantic registry routing showing live query escalation and contextual memory locks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Side: Dynamic Query Triggers (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-neutral-500 uppercase block tracking-wider">SELECT PROSPECT INQUIRY TO ROUTE:</span>
            <div className="space-y-2.5">
              {queries.map((q) => (
                <button
                  key={q.id}
                  onClick={() => triggerQueryAnalysis(q.id)}
                  className={`w-full text-left p-3 rounded-lg border text-xs leading-relaxed transition-all flex items-start gap-2 cursor-pointer ${
                    activeQueryId === q.id
                      ? 'bg-neutral-900 border-[#F6B436] text-white font-medium shadow-md'
                      : 'bg-[#0a0a0a] border-neutral-800/80 text-neutral-400 hover:text-white hover:border-neutral-700'
                  }`}
                >
                  <Send className={`w-3.5 h-3.5 mt-0.5 ${activeQueryId === q.id ? 'text-[#F6B436]' : 'text-neutral-600'}`} />
                  <span>"{q.text}"</span>
                </button>
              ))}
            </div>
          </div>

          {/* Current Actions console */}
          <div className="bg-[#050505] p-3 rounded-lg border border-neutral-900 font-mono text-[10.5px] text-neutral-400 space-y-1 min-h-[100px]">
            <span className="text-[9px] text-[#F6B436] uppercase tracking-wider block font-bold mb-1">// DYNAMIC CLASSIFICATION LOGS</span>
            {routingFlow.length === 0 ? (
              <span className="text-neutral-700 italic block pt-3">Awaiting query classification dispatch...</span>
            ) : (
              routingFlow.map((line, lIdx) => (
                <span key={lIdx} className="block text-neutral-400 font-mono">
                  {line}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Graph Interface Visualizer (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-[#080808] p-4 rounded-xl border border-neutral-800 font-mono text-xs">
          <div>
            <div className="flex justify-between items-center text-[10px] text-neutral-500 pb-2 border-b border-neutral-900">
              <span>PERSISTENT SEMANTIC MEMORY NETWORK</span>
              <span className="text-neutral-400 uppercase">Interactive Node Web</span>
            </div>

            {/* Semantic graph network map with dots */}
            <div className="relative py-4 my-2 min-h-[160px] bg-neutral-950 rounded border border-neutral-900 overflow-hidden flex flex-wrap justify-center items-center gap-3 p-3">
              <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(#1f1f1f_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-40" />

              {nodesList.map((node, nIdx) => {
                const isActive = activeNodes.includes(node);
                return (
                  <div
                    key={nIdx}
                    className={`relative z-10 p-2 py-1.5 rounded text-[10px] font-mono border transition-all duration-300 flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#F6B436]/15 hover:bg-[#F6B436]/25 border-[#F6B436] text-white shadow-[0_0_8px_rgba(246,180,54,0.3)]'
                        : 'bg-neutral-900/60 border-neutral-800 text-neutral-500'
                    }`}
                  >
                    <Network className={`w-3 h-3 ${isActive ? 'text-[#F6B436] animate-pulse' : 'text-neutral-700'}`} />
                    <span>{node}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 mt-2">
            <span className="text-[10px] uppercase font-bold text-[#F6B436] block tracking-wider">RETRIEVED GRAPH CONTEXT MEMORIES:</span>
            <div className="space-y-1.5">
              {retrievedMemories.length === 0 ? (
                <div className="text-center p-4 bg-[#050505] rounded border border-neutral-900 text-[10.5px] italic text-neutral-600">
                  Select a query on the left to witness persistent semantic routing & retrieval.
                </div>
              ) : (
                retrievedMemories.map((memo, mIdx) => (
                  <div key={mIdx} className="p-2 border border-neutral-800 bg-[#050505] text-neutral-300 text-[10.5px] rounded flex items-center gap-2">
                    <Database className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span className="font-sans leading-relaxed">{memo}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


// ==========================================
// 4. VAANI SEVA VISUALIZER
// ==========================================
export function VaaniSevaVisualizer() {
  const [selectedLanguage, setSelectedLanguage] = useState<'hi' | 'kn' | 'bn' | 'en'>('hi');
  const [stateQueryIdx, setStateQueryIdx] = useState<number>(-1);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [hasOutput, setHasOutput] = useState<boolean>(false);

  const database = {
    hi: {
      queries: [
        { q: 'किसान सम्मान निधि की अगली किश्त कब आएगी?', a: 'डेटाबेस मिलान से आपके प्रलेखन स्वीकृत हैं। ९४% भविष्यवाणी विश्वास स्कोर के अनुसार आपकी रु २००० की किश्त २५ जून तक आपके बैंक खाते में स्थानांतरित की जाएगी। (XGBoost Classifier)', status: 'Approved', details: 'Aadhaar validated | Registration Active' },
        { q: 'सोलर पंप अनुदान योजना के लिए आवेदन कैसे करें?', a: 'प्रधानमंत्री कुसुम योजना के अंतर्गत आपका बैंक विवरण मुख्य मानदंड है। वर्तमान में आपका राज्य अनुपात ४६% है। अधिकृत केंद्र पर सत्यापित बायोमेट्रिक सबमिट करें।', status: 'Action Required', details: 'Biometric verification pending at block office' }
      ]
    },
    kn: {
      queries: [
        { q: 'ನನ್ನ ಕೃಷಿ ಸಮ್ಮಾನ್ ನೆರವು ಯಾವಾಗ ಜಮೆಯಾಗುತ್ತದೆ?', a: 'ನಿಮ್ಮ ಭೂದಾಖಲೆಗಳ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ. ನಮ್ಮ ಭವಿಷ್ಯ ನಕ್ಷೆಗನುಗುಣವಾಗಿ ರೂ ೨೦೦೦ ಸಹಾಯಧನವು ಜೂನ್ ೨೫ ರೊಳಗೆ ನಿಮ್ಮ ಖಾತೆಗೆ ಜಮೆ ಆಗಲಿದೆ. (XGBoost predicted Eligibility: 98.4%)', status: 'Approved', details: 'FRUITS ID matched | Bank seeded' },
        { q: 'ಕೃಷಿ ಹೊಂಡ ಯೋಜನೆಗೆ ಸಬ್ಸಿಡಿ ಪಡೆಯುವುದು ಹೇಗೆ?', a: 'ಕೃಷಿ ಹೊಂಡ ನಿರ್ಮಾಣಕ್ಕೆ ಶೇಕಡಾ ೮೦% ರಷ್ಟು ಪ್ರೋತ್ಸಾಹಧನ ಲಭ್ಯವಿದೆ. ನಿಮ್ಮ ಹೋಬಳಿ ಸಹಾಯಕ ಕೃಷಿ ನಿರ್ದೇಶಕರ ಕಚೇರಿಗೆ ಅರ್ಜಿ ನೋಂದಣಿ ದಾಖಲಿಸಿ.', status: 'Action Required', details: 'Site inspection check scheduled' }
      ]
    },
    bn: {
      queries: [
        { q: 'আমার কৃষক বন্ধু প্রকল্পের ভাতা কবে পাবো?', a: 'আপনার পোর্টাল তথ্য যাচাই সফল হয়েছে। মডেল প্রেডিকশন ৯১% আশ্বাস দিচ্ছে যে আগামী ২৫শে জুনের মধ্যে আপনার সরাসরি ব্যাঙ্ক অ্যাকাউন্টে ভাতা পাঠানো হবে।', status: 'Approved', details: 'Voter ID matched | Account verify status ok' },
        { q: 'নতুন ট্র্যাক্টরের ভর্তুকির জন্য কি করণীয়?', a: 'কৃষি যন্ত্রীকরণ প্রকল্পের আওতায় ৫০% পর্যন্ত ভর্তুকি রয়েছে। আপনার নিজস্ব ব্লক অফিসে প্রয়োজনীয় জমির নকশা ও ব্যাংক দলিল সহ জমা দিন।', status: 'Action Required', details: 'Quotation upload missing' }
      ]
    },
    en: {
      queries: [
        { q: 'When is the next agricultural equipment subsidy cycle?', a: 'Database analysis confirms all required fields are validated. Our model indicates payment processing will complete by June 25th with 96.2% reliability score.', status: 'Approved', details: 'Verified Land Records | Bank Seeded' },
        { q: 'How do I claim solar-powered tubewell incentives?', a: 'Your current demographic area falls under the high-priority scheme. Biometric validation must be cleared online or via block kiosks to resume disbursement.', status: 'Action Required', details: 'Additional block authority check pending' }
      ]
    }
  };

  const handleQueryClick = (idx: number) => {
    setIsProcessing(true);
    setHasOutput(false);
    setStateQueryIdx(idx);

    setTimeout(() => {
      setIsProcessing(false);
      setHasOutput(true);
    }, 1800);
  };

  const activeLangData = database[selectedLanguage];
  const activeQuery = stateQueryIdx !== -1 ? activeLangData.queries[stateQueryIdx] : null;

  return (
    <div className="w-full bg-[#111111] text-white p-6 md:p-8 rounded-2xl border border-neutral-800 font-sans shadow-2xl relative overflow-hidden">
      {/* Wave aesthetic background */}
      <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#F6B436]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="pb-6 border-b border-neutral-800 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="inline-block text-[10px] uppercase tracking-widest text-[#F6B436] font-mono border border-[#F6B436]/40 px-2 py-0.5 rounded mb-2">
            Voice-First Welfare AI Engine
          </span>
          <h4 className="text-xl font-display font-bold text-white tracking-tight">VAANI SEVA INTERFACE</h4>
          <p className="text-xs text-neutral-400 mt-1">
            Multilingual speech processing simulation deploying XGBoost classifications with Gemini synthesis.
          </p>
        </div>

        {/* Language Buttons */}
        <div className="flex gap-1.5 border border-neutral-800/80 bg-black p-1 rounded-lg">
          <button
            onClick={() => { setSelectedLanguage('hi'); setStateQueryIdx(-1); setHasOutput(false); }}
            className={`px-2.5 py-1 text-xs rounded transition-all font-sans font-medium ${selectedLanguage === 'hi' ? 'bg-[#F6B436] text-black font-semibold' : 'text-neutral-400 hover:text-white'}`}
          >
            हिंदी
          </button>
          <button
            onClick={() => { setSelectedLanguage('kn'); setStateQueryIdx(-1); setHasOutput(false); }}
            className={`px-2.5 py-1 text-xs rounded transition-all font-sans font-medium ${selectedLanguage === 'kn' ? 'bg-[#F6B436] text-black font-semibold' : 'text-neutral-400 hover:text-white'}`}
          >
            ಕನ್ನಡ
          </button>
          <button
            onClick={() => { setSelectedLanguage('bn'); setStateQueryIdx(-1); setHasOutput(false); }}
            className={`px-2.5 py-1 text-xs rounded transition-all font-sans font-medium ${selectedLanguage === 'bn' ? 'bg-[#F6B436] text-black font-semibold' : 'text-neutral-400 hover:text-white'}`}
          >
            বাংলা
          </button>
          <button
            onClick={() => { setSelectedLanguage('en'); setStateQueryIdx(-1); setHasOutput(false); }}
            className={`px-2.5 py-1 text-xs rounded transition-all font-mono font-medium ${selectedLanguage === 'en' ? 'bg-[#F6B436] text-black font-semibold' : 'text-neutral-400 hover:text-white'}`}
          >
            EN
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Queries Panel (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-neutral-500 uppercase block tracking-wider">TAP PRE-SET VOICE INQUIRIES:</span>
            <div className="space-y-2">
              {activeLangData.queries.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQueryClick(idx)}
                  className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    stateQueryIdx === idx
                      ? 'bg-neutral-900 border-[#F6B436] text-white font-semibold'
                      : 'bg-[#0a0a0a] border-neutral-800/80 text-neutral-400 hover:text-white hover:border-neutral-700'
                  }`}
                >
                  <span className="leading-relaxed">"{item.q}"</span>
                  <Volume2 className={`w-4 h-4 flex-shrink-0 ${stateQueryIdx === idx ? 'text-[#F6B436]' : 'text-neutral-600'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Voice Wave graphic */}
          <div className="bg-[#050505] p-4 rounded-lg border border-neutral-900 flex flex-col items-center justify-center space-y-2 min-h-[100px]">
            <span className="text-[9px] font-mono text-neutral-500 uppercase self-start tracking-wider">SPEECH INPUT SENSOR</span>
            <div className="flex items-center justify-center gap-1.5 h-10 w-full">
              {isProcessing ? (
                Array.from({ length: 15 }).map((_, waveIdx) => {
                  const heights = [3, 9, 6, 8, 4, 10, 5, 9, 7, 3, 10, 6, 8, 4, 6];
                  const animationDelay = `${(waveIdx * 0.1).toFixed(1)}s`;
                  return (
                    <span
                      key={waveIdx}
                      style={{ animationDelay }}
                      className="w-[3px] bg-[#F6B436] rounded-full animate-[pulse_1000ms_infinite] h-8"
                    />
                  );
                })
              ) : (
                <div className="flex items-center gap-1.5 opacity-30">
                  {Array.from({ length: 15 }).map((_, waveIdx) => (
                    <span key={waveIdx} className="w-[3px] h-1.5 bg-neutral-600 rounded-full" />
                  ))}
                </div>
              )}
            </div>
            <span className="text-[9px] font-mono text-neutral-600">
              {isProcessing ? 'TRANSCRIPTION IN PROGRESS...' : 'MIC PATTERN IDLE'}
            </span>
          </div>
        </div>

        {/* Output Screen (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-[#080808] p-4 rounded-xl border border-neutral-800 font-mono text-xs">
          <div className="flex justify-between items-center text-[10px] text-neutral-500 pb-2 border-b border-neutral-900">
            <span>DECISION MATRIX & RESPONSE</span>
            <span className="text-neutral-400 uppercase">TELEPHONY OUTPUT SCREEN</span>
          </div>

          <div className="flex-1 my-3 flex flex-col justify-center min-h-[200px]">
            {isProcessing && (
              <div className="space-y-2 animate-pulse text-center p-6">
                <Brain className="w-8 h-8 text-[#F6B436] mx-auto animate-spin" />
                <p className="text-neutral-400 font-semibold text-xs mt-2">Computing eligibility score (XGBoost Classifier)...</p>
                <p className="text-[10px] text-neutral-600">Mapping feature importance values & synthesizing response...</p>
              </div>
            )}

            {!isProcessing && !hasOutput && (
              <div className="text-center p-6 text-neutral-600 space-y-1.5">
                <HelpCircle className="w-10 h-10 text-neutral-800 mx-auto" />
                <p className="text-neutral-400">Audio Telephony Output Standby</p>
                <p className="text-[10px] text-neutral-700">Choose and trigger one of the Indian local dialect audio queries to trace decisions.</p>
              </div>
            )}

            {!isProcessing && hasOutput && activeQuery && (
              <div className="space-y-4 animate-fade-in font-sans">
                {/* Decision Header */}
                <div className="flex justify-between items-center pb-2.5 border-b border-neutral-900 font-mono text-xs">
                  <span className="text-neutral-400 uppercase text-[10px]">Classification Verdict:</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    activeQuery.status === 'Approved' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900' : 'bg-amber-950 text-amber-400 border border-amber-905'
                  }`}>
                    {activeQuery.status.toUpperCase()}
                  </span>
                </div>

                {/* Sub-details */}
                <div className="p-3 bg-neutral-950 rounded border border-neutral-900 space-y-3">
                  <div>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider block">QUERY AUDIO TRANSCRIPT:</span>
                    <p className="text-neutral-300 text-xs italic font-medium leading-relaxed mt-1">
                      "{activeQuery.q}"
                    </p>
                  </div>

                  <div>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider block">GEMINI DYNAMIC INSTRUCTION RESPONSE:</span>
                    <p className="text-white text-xs leading-relaxed font-normal mt-1">
                      {activeQuery.a}
                    </p>
                  </div>
                </div>

                {/* Feature mapping */}
                <div className="space-y-2 font-mono text-[10px]">
                  <span className="text-neutral-500 uppercase tracking-wide block">XGBOOST FEATURE ALIGNMENT:</span>
                  <div className="bg-black p-2.5 rounded border border-neutral-900 space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Pipeline Integrity Match:</span>
                      <span className="text-emerald-400">{activeQuery.details}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] pt-1 border-t border-neutral-900/60 font-mono text-neutral-500">
                  <span>Multilingual Speech-to-Speech Engine</span>
                  <span className="flex items-center gap-1 cursor-pointer text-[#F6B436] hover:underline">
                    Trigger Voice Playback <Volume2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
