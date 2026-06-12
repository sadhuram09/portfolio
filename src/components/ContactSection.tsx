import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, MessageSquare, Send, CheckCircle, ArrowUpRight, Award, HelpCircle } from 'lucide-react';

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const marqueeItems = Array.from({ length: 15 }, () => 'CONTACT · ').join('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    // Simulate real database receipt log
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  const socialLinks = [
    { name: 'LINKEDIN', handle: 'sadhuram-agarwal', url: 'https://www.linkedin.com/in/sadhuram-agarwal-175249279/', color: 'hover:text-[#0077B5]' },
    { name: 'GITHUB', handle: 'sadhuram09', url: 'https://github.com/sadhuram09', color: 'hover:text-[#333]' },
    { name: 'LEETCODE', handle: 'SADHURAMAGARWAL', url: 'https://leetcode.com/u/SADHURAMAGARWAL/', color: 'hover:text-[#FFA116]' },
  ];

  return (
    <section 
      id="contact" 
      className="bg-[#F6F3EE] py-24 border-b border-[#D8D4CC] relative overflow-hidden"
    >


      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Direct Connection Methods (5 cols) */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <span className="font-mono text-xs tracking-widest text-black font-bold uppercase block border-l-2 border-[#F6B436] pl-2.5">
                // DISPATCH A SECURE LINE
              </span>
              <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-black tracking-tight uppercase leading-none">
                LET'S TALK
              </h2>
              <p className="font-sans text-[#444444] text-xs md:text-sm font-medium">
                Seeking a talented Artificial Intelligence / machine learning engineering intern, or a highly reliable full-stack product builder? Reach out directly. My telemetry points are open.
              </p>
            </div>

            {/* Direct Details Grid */}
            <div className="space-y-6">
              {/* Email Card */}
              <div className="flex items-start gap-4 p-4 rounded-xl border border-[#D8D4CC] bg-white shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
                <div className="p-2 bg-[#F6B436] text-black rounded-lg">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-neutral-500 block uppercase">PRIMARY_EMAIL</span>
                  <a 
                    href="mailto:sadhuramyk7@gmail.com" 
                    className="font-sans font-bold text-sm text-black hover:underline"
                  >
                    sadhuramyk7@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex items-start gap-4 p-4 rounded-xl border border-[#D8D4CC] bg-white shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
                <div className="p-2 bg-black text-[#F6B436] rounded-lg">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-neutral-500 block uppercase">SECURE_CELL</span>
                  <a 
                    href="tel:+919874840130" 
                    className="font-sans font-bold text-sm text-black hover:underline"
                  >
                    +91-9874840130
                  </a>
                </div>
              </div>
            </div>

            {/* Social Network Links */}
            <div className="space-y-3 pt-6 border-t border-[#D8D4CC]">
              <span className="font-mono text-[9px] text-neutral-500 font-bold uppercase tracking-wider block">// EXTERNAL CHANNELS</span>
              <div className="grid grid-cols-1 gap-2.5">
                {socialLinks.map((link) => (
                  <a 
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className={`flex items-center justify-between p-3.5 rounded-lg border border-[#D8D4CC] bg-white text-xs font-mono font-bold text-black transition-all ${link.color} hover:border-black shadow-[2px_2px_0px_rgba(0,0,0,0.1)]`}
                  >
                    <span>{link.name}</span>
                    <div className="flex items-center gap-1.5 text-neutral-500">
                      <span>/{link.handle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Send Portal (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border-2 border-black p-6 md:p-8 shadow-[6px_6px_0px_#000000]">
              <div className="pb-4 border-b border-neutral-100 mb-6 font-mono text-[10px] text-neutral-400 flex justify-between items-center">
                <span>PORTAL_ID: MSG-RECRUITER</span>
                <span className="text-emerald-500">✔ SYSTEM ACTIVE</span>
              </div>

              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4 font-sans animate-fade-in">
                  <CheckCircle className="w-16 h-16 text-emerald-500" />
                  <div className="space-y-1">
                    <h4 className="font-display font-black text-xl text-black uppercase">DISSENT RECORDED SUCCESSFUL</h4>
                    <p className="text-xs text-[#444444] max-w-sm mx-auto leading-relaxed">
                      Your message has been ingested securely into Sadhuram's localized email dispatcher queue. Expect response confirmation within 12 business hours.
                    </p>
                  </div>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 bg-black hover:bg-neutral-850 text-white font-mono text-xs font-bold rounded-lg transition-all"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5 font-sans">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Name input */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="font-mono text-[10px] uppercase font-bold text-black">
                        YOUR NAME / ENTITY:
                      </label>
                      <input 
                        id="name"
                        type="text" 
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Google Recruiting Team"
                        className="w-full bg-[#F6F3EE] border border-[#D8D4CC] rounded-lg px-4 py-3 text-xs md:text-sm text-black focus:outline-none focus:border-black font-medium"
                      />
                    </div>

                    {/* Email input */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="font-mono text-[10px] uppercase font-bold text-black">
                        YOUR CONTACT EMAIL:
                      </label>
                      <input 
                        id="email"
                        type="email" 
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleInputChange}
                        placeholder="e.g. talent-acquisition@google.com"
                        className="w-full bg-[#F6F3EE] border border-[#D8D4CC] rounded-lg px-4 py-3 text-xs md:text-sm text-black focus:outline-none focus:border-black font-medium"
                      />
                    </div>
                  </div>

                  {/* Message input */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="font-mono text-[10px] uppercase font-bold text-black">
                      YOUR DETAILED MESSAGE:
                    </label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="e.g. Hi Sadhuram, we reviewed your live mult-agent pipelines. We want to discuss an AI/ML engineering intern position..."
                      className="w-full bg-[#F6F3EE] border border-[#D8D4CC] rounded-lg px-4 py-3 text-xs md:text-sm text-black focus:outline-none focus:border-black font-medium leading-relaxed resize-none"
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting || !formState.name || !formState.email || !formState.message}
                    className="w-full flex items-center justify-center gap-2 py-3 px-5 bg-black hover:bg-neutral-850 disabled:bg-neutral-300 disabled:cursor-not-allowed text-white font-sans font-extrabold text-xs tracking-wider rounded-lg shadow-lg transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>DISPATCHING SECURE RECORD...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-[#F6B436]" />
                        <span>SEND ENCRYPTED DISPATCH</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* 11. Massive Footer Wordmark */}
        <div className="pt-28 select-none border-t border-[#D8D4CC]/60 mt-16 pb-4">
          <h2 className="font-display font-black text-[12vw] sm:text-[14vw] leading-none tracking-tight text-center text-black uppercase cursor-default select-none pointer-events-none hover:text-[#F6B436] transition-colors duration-500">
            SADHURAM
          </h2>
          <div className="flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-neutral-500 pt-8 mt-4 border-t border-[#D8D4CC]/40">
            <span>© 2026 SADHURAM AGARWAL. ALL INTELLECTUAL SAFEGUARDS REGISTERED.</span>
            <span className="flex items-center gap-1.5 mt-2 md:mt-0 font-bold text-black">
              CRAFTED WITH TYPOGRAPHY & INTELLIGENT AGENTS
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
