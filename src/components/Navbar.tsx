import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowUpRight, School, GraduationCap, Laptop, Menu, X } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Platform Gateway', href: '#gateway' },
    { label: 'Ecosystem Features', href: '#features' },
    { label: 'Pathways Simulator', href: '#simulator' },
    { label: 'Platform Stats', href: '#stats' },
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/70 backdrop-blur-xl border-b border-white/5 py-4 shadow-lg shadow-slate-950/20'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <motion.div
              id="brand-logo"
              className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-400 via-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/20"
              whileHover={{ rotate: 15, scale: 1.05 }}
            >
              <Sparkles className="w-5 h-5 text-white" />
              <div className="absolute inset-0 rounded-xl border border-white/30" />
            </motion.div>
            <div>
              <span className="font-sans font-bold text-lg md:text-xl text-white tracking-tight flex items-center gap-1.5">
                CervoSys <span className="text-xs bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/20 font-mono">Ecosystem</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6 bg-slate-900/50 px-5 py-2.5 rounded-full border border-white/5 backdrop-blur-sm">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  id={`nav-link-${item.label.toLowerCase().replace(/ /g, '-')}`}
                  href={item.href}
                  className="font-sans text-sm font-medium text-slate-350 hover:text-sky-400 transition-all duration-150"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              id="nav-partner-btn"
              onClick={onContactClick}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all duration-150 active:scale-95"
            >
              <School className="w-4 h-4 text-sky-400" />
              Institutions
            </button>
            <a
              id="nav-interngo-direct"
              href="https://interngo.cervosys.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-slate-900 border border-indigo-500/30 rounded-full hover:bg-slate-800 transition-all duration-150"
            >
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              Interngo <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a
              id="nav-nexalearn-direct"
              href="https://nexalearn.cervosys.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-sky-500 rounded-full hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all duration-150"
            >
              <Laptop className="w-4 h-4" />
              NexaLearn <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              id="nav-mobile-partner"
              onClick={onContactClick}
              className="p-1 px-3 text-xs bg-slate-900 border border-white/5 rounded-full text-slate-300"
            >
              Partner
            </button>
            <button
              id="nav-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation View */}
      {mobileMenuOpen && (
        <motion.div
          id="mobile-menu"
          className="lg:hidden absolute top-full left-0 w-full bg-slate-950 border-b border-white/10 shadow-2xl p-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          <div className="flex flex-col gap-4">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans text-base font-medium text-slate-300 hover:text-sky-400 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="h-px bg-white/10 my-2" />
            <div className="flex flex-col gap-3">
              <a
                href="https://interngo.cervosys.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 text-sm font-semibold text-slate-200 bg-slate-900 border border-white/10 rounded-xl"
              >
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                Open Interngo Dashboard
              </a>
              <a
                href="https://nexalearn.cervosys.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-sky-500 rounded-xl"
              >
                <Laptop className="w-4 h-4" />
                Open NexaLearn Platform
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
