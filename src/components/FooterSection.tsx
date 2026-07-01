import { Sparkles, Globe, Mail, Landmark, MessageCircleCode } from 'lucide-react';

interface FooterSectionProps {
  onContactClick: () => void;
}

export default function FooterSection({ onContactClick }: FooterSectionProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="relative bg-slate-950/80 border-t border-white/5 pt-20 pb-10 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 items-start">
          
          {/* Logo & Brand Brief */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-400 via-indigo-500 to-violet-600 shadow-md">
                <Sparkles className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-sans font-bold text-lg text-white">
                CervoSys <span className="text-xs bg-indigo-554/10 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-505/20 font-mono">Core</span>
              </span>
            </div>
            
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              CervoSys simplifies academic and corporate orchestration, deploying modern SaaS gateways to prepare and monitor the global student workforce securely.
            </p>

            <div className="flex items-center gap-3 pt-2 text-xs text-slate-500 font-mono">
              <span className="flex items-center gap-1">
                <Landmark className="w-3.5 h-3.5" /> High Placement Success
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MessageCircleCode className="w-3.5 h-3.5" /> Dev Core Active
              </span>
            </div>
          </div>

          {/* Quick Access links to Platform Gateways */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
              Platform Gateways
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://interngo.cervosys.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-indigo-400 transition-colors flex items-center gap-1.5"
                >
                  Interngo Portal
                  <span className="text-[9px] bg-indigo-500/10 text-indigo-300 font-bold px-1.5 py-0.5 rounded">
                    LIVE
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="https://nexalearn.cervosys.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5"
                >
                  NexaLearn Academy
                  <span className="text-[9px] bg-cyan-500/10 text-cyan-300 font-bold px-1.5 py-0.5 rounded">
                    LIVE
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="#simulator"
                  className="text-slate-400 hover:text-indigo-400 transition-colors"
                >
                  Ecosystem Pathway Simulator
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Access links to Institution Partnership */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
              Institutions
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  onClick={onContactClick}
                  className="text-left hover:text-white transition-colors cursor-pointer"
                >
                  Request Demo Setup
                </button>
              </li>
              <li>
                <button
                  onClick={onContactClick}
                  className="text-left hover:text-white transition-colors cursor-pointer"
                >
                  Enterprise Onboard Call
                </button>
              </li>
              <li>
                <a
                  href="#features"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Ecosystem Specifications
                </a>
              </li>
            </ul>
          </div>

          {/* Core Contacts and Support details */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
              Support Core
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <a href="mailto:support@cervosys.com" className="hover:text-white transition-colors">
                  support@cervosys.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span className="text-slate-400">cervosys.app</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom separator */}
        <div className="h-px bg-white/5 mb-8" />

        {/* Copyright info */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans">
          <div>
            © {currentYear} CervoSys Education Ecosystem. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400">Security Audit Logs</a>
            <a href="#" className="hover:text-slate-400">Platform Terms</a>
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
