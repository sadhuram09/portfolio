import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Code, Database, Sparkles, FileText } from 'lucide-react';

export default function FloatingNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'ABOUT', href: '#about' },
    { name: 'TECH STACK', href: '#tech-stack' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      <nav 
        id="floating-nav"
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#F6F3EE]/95 border border-[#D8D4CC] shadow-md backdrop-blur-md py-3 px-6 rounded-full' 
            : 'bg-transparent py-5 px-4'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo / Initials */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="font-display font-extrabold text-[#000000] tracking-tight text-lg md:text-xl relative">
              SADHURAM AGARWAL
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#F6B436] transition-all duration-300 group-hover:w-full" />
            </span>
            <span className="font-mono text-[9px] text-[#000000] border border-[#000000]/20 rounded-full px-2 py-0.5 bg-[#F6B436]/10 group-hover:bg-[#F6B436] group-hover:text-black transition-all">
              AI/ML
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 font-mono text-xs font-semibold tracking-wide text-[#444444]">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="hover:text-black hover:underline underline-offset-4 decoration-[#F6B436] decoration-2 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Resume CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a 
              href="https://drive.google.com/file/d/11qLmdcbC6mLHQKfFKP15AO-aJ9Dc2hQr/view"
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center gap-1.5 font-sans font-bold text-xs tracking-wide text-black hover:text-[#444444] transition-colors"
            >
              RESUME
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a 
              href="#contact" 
              className="px-5 py-2 bg-[#F6B436] hover:bg-[#EAA11A] text-black font-sans font-bold text-xs tracking-wider rounded-full border border-black shadow-[2px_2px_0px_#000000] active:translate-y-0.5 active:shadow-none transition-all"
            >
              HIRE ME
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-black hover:bg-[#D8D4CC]/30 rounded-lg transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-[#F6F3EE] flex flex-col justify-center p-8 transition-all duration-300 md:hidden"
        >
          <div className="space-y-8 font-display font-extrabold text-3xl tracking-tight text-black">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block hover:text-[#F6B436] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="border-t border-[#D8D4CC] pt-8 mt-12 space-y-6">
            <a 
              href="https://drive.google.com/file/d/11qLmdcbC6mLHQKfFKP15AO-aJ9Dc2hQr/view"
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center justify-between font-sans font-bold text-lg text-black hover:text-[#F6B436]"
            >
              <span>READ RESUME</span>
              <FileText className="w-5 h-5 text-[#F6B436]" />
            </a>
            <a 
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full block text-center py-4 bg-[#F6B436] hover:bg-[#EAA11A] text-black font-sans font-bold text-lg rounded-xl border-2 border-black shadow-[4px_4px_0px_#000000]"
            >
              CONTACT SADHURAM
            </a>
          </div>
        </div>
      )}
    </>
  );
}
