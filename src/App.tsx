import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  ArrowUpRight,
  School,
  ArrowRight,
  Beaker,
  Printer
} from 'lucide-react';
import ParticleBackground from './components/ParticleBackground';

export default function App() {
  const [gatewaySelected, setGatewaySelected] = useState<null | 'interngo' | 'nexalearn' | 'ruanglab' | 'papergo'>(null);

  // Reset gateway loading state on ANY form of returning to this page
  useEffect(() => {
    // Always reset on mount (covers full page reload / re-render)
    setGatewaySelected(null);

    // Handle browser back/forward via bfcache or regular navigation
    const handlePageShow = () => {
      setGatewaySelected(null);
    };

    // Handle tab becoming visible again (e.g. user switches back from another tab)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        setGatewaySelected(null);
      }
    };

    // Handle browser history navigation (back/forward buttons)
    const handlePopState = () => {
      setGatewaySelected(null);
    };

    // Handle window regaining focus
    const handleFocus = () => {
      setGatewaySelected(null);
    };

    window.addEventListener('pageshow', handlePageShow);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('pageshow', handlePageShow);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  const handleRedirect = (target: 'interngo' | 'nexalearn' | 'ruanglab' | 'papergo') => {
    setGatewaySelected(target);
    const urlMap = {
      interngo: 'https://interngo.cervosys.app/',
      nexalearn: 'https://nexalearn.cervosys.app/',
      ruanglab: 'https://ruanglab.cervosys.app/',
      papergo: 'https://papergo.cervosys.app/'
    };
    const url = urlMap[target];
    
    // Smooth simulation delay before redirection
    setTimeout(() => {
      window.location.href = url;
    }, 850);

    // Safety timeout: reset loading state if redirect fails or user stays on page
    setTimeout(() => {
      setGatewaySelected(null);
    }, 5000);
  };

  return (
    <div 
      id="cervosys-root" 
      className="min-h-screen text-slate-100 flex flex-col justify-between select-none relative bg-[#020617] overflow-hidden font-sans"
    >
      {/* Dynamic Animated Particle Background */}
      <ParticleBackground />

      {/* Decorative Blur Orbs for visual layout depth */}
      <div className="absolute top-[15%] left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-1/4 translate-y-1/2 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none z-0" />

      {/* Header Bar */}
      <header className="relative w-full z-20 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-tr from-sky-450 via-indigo-500 to-indigo-650 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-white/15">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <span className="font-sans font-bold text-lg text-white tracking-tight flex items-center gap-1.5">
              CervoSys
              <span className="text-[10px] bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/20 font-mono">
                Ecosystem
              </span>
            </span>
          </div>
        </div>
        <div className="text-xs text-slate-400 font-mono hidden sm:flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-full border border-white/5">
          <span className="w-2 h-2 rounded-full bg-emerald-450 animate-ping" />
          <span>Your Digital Gateway</span>
        </div>
      </header>

      {/* Central Seamless Portal Gateway */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <motion.div
          id="login-container"
          className="w-full max-w-3xl"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* Main Card container using specified #4267b2 color */}
          <div 
            id="login-form-card"
            className="w-full rounded-[24px] shadow-2xl overflow-hidden border border-white/15 relative transform transition-all duration-350 p-5 sm:p-7"
            style={{ 
              backgroundColor: '#4267b2',
              boxShadow: '0 25px 50px -12px rgba(66, 103, 178, 0.4)'
            }}
          >
            {/* Visual Glass Spotlights */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-black/15 rounded-full blur-2xl pointer-events-none" />

            {/* Heading Section */}
            <div className="text-center mb-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-white/15 rounded-full border border-white/20 mb-3 shadow-sm">
                <School className="w-3 h-3 text-white" />
                <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-white">
                  Education Gateway Portal
                </span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl font-sans font-extrabold text-white tracking-tight leading-tight">
                CervoSys Ecosystem
              </h1>
              <p className="text-xs sm:text-sm text-indigo-100 mt-2 leading-relaxed max-w-lg mx-auto">
                Access your internship management, dynamic virtual learning labs, on-demand print pipelines, and syllabus resources from our secure ecosystem hubs.
              </p>
            </div>

            {/* Four Action-Rich Gateway Access Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10 items-stretch">
              
              {/* Card 1: Interngo */}
              <button
                id="btn-goto-interngo"
                onClick={() => handleRedirect('interngo')}
                disabled={gatewaySelected !== null}
                className="group relative text-left p-4.5 rounded-xl bg-sky-400/15 hover:bg-sky-400/25 backdrop-blur-md border border-sky-400/30 hover:border-sky-400/60 shadow-lg hover:shadow-[0_0_20px_rgba(56,189,248,0.22)] transition-all flex flex-col justify-between min-h-[152px] cursor-pointer disabled:opacity-75 active:scale-[0.98] w-full"
              >
                <div className="w-full flex flex-col">
                  <div className="flex items-center justify-between mb-3 w-full">
                    <div className="p-2 bg-sky-500/20 border border-sky-400/30 text-white rounded-lg shadow-inner group-hover:scale-105 transition-transform duration-300">
                      <Briefcase className="w-[18px] h-[18px] text-sky-300" />
                    </div>
                    <div className="p-1.5 bg-white/5 border border-white/5 rounded-full text-white/50 group-hover:text-white group-hover:bg-white/10 transition-all duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                    </div>
                  </div>
                  
                  <h3 className="font-sans font-bold text-lg text-white tracking-tight">
                    Interngo
                  </h3>
                  <p className="text-[11.5px] text-slate-100 mt-1.5 leading-snug">
                    Internship onboarding, monitoring, compliance preparation, and daily status reports.
                  </p>
                </div>

                <div className="w-full mt-3 pt-2 border-t border-sky-400/20">
                  <span className="text-[9px] text-sky-200/90 font-mono tracking-wider block font-semibold animate-pulse">interngo.cervosys.app</span>
                </div>

                {gatewaySelected === 'interngo' && (
                  <div className="absolute inset-0 bg-sky-600/95 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center gap-1.5">
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-[11px] font-mono text-white animate-pulse">Securing redirection...</span>
                  </div>
                )}
              </button>

              {/* Card 2: NexaLearn */}
              <button
                id="btn-goto-nexalearn"
                onClick={() => handleRedirect('nexalearn')}
                disabled={gatewaySelected !== null}
                className="group relative text-left p-4.5 rounded-xl bg-fuchsia-400/15 hover:bg-fuchsia-400/25 backdrop-blur-md border border-fuchsia-400/30 hover:border-fuchsia-400/60 shadow-lg hover:shadow-[0_0_20px_rgba(217,70,239,0.22)] transition-all flex flex-col justify-between min-h-[152px] cursor-pointer disabled:opacity-75 active:scale-[0.98] w-full"
              >
                <div className="w-full flex flex-col">
                  <div className="flex items-center justify-between mb-3 w-full">
                    <div className="p-2 bg-fuchsia-500/20 border border-fuchsia-400/30 text-white rounded-lg shadow-inner group-hover:scale-105 transition-transform duration-300">
                      <GraduationCap className="w-[18px] h-[18px] text-fuchsia-300" />
                    </div>
                    <div className="p-1.5 bg-white/5 border border-white/5 rounded-full text-white/50 group-hover:text-white group-hover:bg-white/10 transition-all duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                    </div>
                  </div>
                  
                  <h3 className="font-sans font-bold text-lg text-white tracking-tight">
                    NexaLearn
                  </h3>
                  <p className="text-[11.5px] text-slate-100 mt-1.5 leading-snug">
                    Courseware modules, interactive assessments, labs, and modern curriculum management.
                  </p>
                </div>

                <div className="w-full mt-3 pt-2 border-t border-fuchsia-400/20">
                  <span className="text-[9px] text-fuchsia-200/90 font-mono tracking-wider block font-semibold animate-pulse">nexalearn.cervosys.app</span>
                </div>

                {gatewaySelected === 'nexalearn' && (
                  <div className="absolute inset-0 bg-fuchsia-600/95 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center gap-1.5">
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-[11px] font-mono text-white animate-pulse">Securing redirection...</span>
                  </div>
                )}
              </button>

              {/* Card 3: RuangLab */}
              <button
                id="btn-goto-ruanglab"
                onClick={() => handleRedirect('ruanglab')}
                disabled={gatewaySelected !== null}
                className="group relative text-left p-4.5 rounded-xl bg-green-400/15 hover:bg-green-400/25 backdrop-blur-md border border-green-400/30 hover:border-green-400/60 shadow-lg hover:shadow-[0_0_20px_rgba(74,222,128,0.22)] transition-all flex flex-col justify-between min-h-[152px] cursor-pointer disabled:opacity-75 active:scale-[0.98] w-full"
              >
                <div className="w-full flex flex-col">
                  <div className="flex items-center justify-between mb-3 w-full">
                    <div className="p-2 bg-green-500/20 border border-green-400/30 text-white rounded-lg shadow-inner group-hover:scale-105 transition-transform duration-300">
                      <Beaker className="w-[18px] h-[18px] text-green-300" />
                    </div>
                    <div className="p-1.5 bg-white/5 border border-white/5 rounded-full text-white/50 group-hover:text-white group-hover:bg-white/10 transition-all duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                    </div>
                  </div>
                  
                  <h3 className="font-sans font-bold text-lg text-white tracking-tight">
                    RuangLab
                  </h3>
                  <p className="text-[11.5px] text-slate-100 mt-1.5 leading-snug">
                    Virtual sandboxes, terminal consoles, and live computing lab work environments.
                  </p>
                </div>

                <div className="w-full mt-3 pt-2 border-t border-green-400/20">
                  <span className="text-[9px] text-green-250 font-mono tracking-wider block font-semibold animate-pulse">ruanglab.cervosys.app</span>
                </div>

                {gatewaySelected === 'ruanglab' && (
                  <div className="absolute inset-0 bg-green-600/95 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center gap-1.5">
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-[11px] font-mono text-white animate-pulse">Securing redirection...</span>
                  </div>
                )}
              </button>

              {/* Card 4: paperGO! */}
              <button
                id="btn-goto-papergo"
                onClick={() => handleRedirect('papergo')}
                disabled={gatewaySelected !== null}
                className="group relative text-left p-4.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 backdrop-blur-md border border-rose-400/30 hover:border-rose-400/60 shadow-lg hover:shadow-[0_0_20px_rgba(244,63,94,0.22)] transition-all flex flex-col justify-between min-h-[152px] cursor-pointer disabled:opacity-75 active:scale-[0.98] w-full"
              >
                <div className="w-full flex flex-col">
                  <div className="flex items-center justify-between mb-3 w-full">
                    <div className="p-2 bg-rose-500/20 border border-rose-400/30 text-white rounded-lg shadow-inner group-hover:scale-105 transition-transform duration-300">
                      <Printer className="w-[18px] h-[18px] text-rose-300" />
                    </div>
                    <div className="p-1.5 bg-white/5 border border-white/5 rounded-full text-white/50 group-hover:text-white group-hover:bg-white/10 transition-all duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                    </div>
                  </div>
                  
                  <h3 className="font-sans font-bold text-lg text-white tracking-tight">
                    paper<span className="text-red-500 font-extrabold drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">GO!</span>
                  </h3>
                  <p className="text-[11.5px] text-slate-100 mt-1.5 leading-snug">
                    On-demand high-speed document printing, institutional syllabus generation, and report pipelines.
                  </p>
                </div>

                <div className="w-full mt-3 pt-2 border-t border-rose-400/20">
                  <span className="text-[9px] text-rose-250 font-mono tracking-wider block font-semibold animate-pulse">papergo.cervosys.app</span>
                </div>

                {gatewaySelected === 'papergo' && (
                  <div className="absolute inset-0 bg-rose-600/95 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center gap-1.5">
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-[11px] font-mono text-white animate-pulse">Securing redirection...</span>
                  </div>
                )}
              </button>

            </div>

            {/* Micro security shield footer inside form card */}
            <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-indigo-50 font-mono">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-350" /> CervoSys Ecosystem Gateway
              </span>
              <span>Port: HTTPS</span>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer copyright section */}
      <footer className="relative w-full z-20 max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] sm:text-xs text-slate-500 font-sans border-t border-white/5 bg-slate-950/20 backdrop-blur-sm">
        <div>
          © {new Date().getFullYear()} CervoSys Education Ecosystem. All rights reserved. Professional Grade Portal Gate.
        </div>
        <div className="flex gap-4">
          <a href="#terms" className="hover:text-slate-400 select-none">Terms of Service</a>
          <a href="#privacy" className="hover:text-slate-400 select-none">Privacy Policy</a>
          <a href="#contact" className="hover:text-slate-400 select-none">System Admin Support</a>
        </div>
      </footer>
    </div>
  );
}
