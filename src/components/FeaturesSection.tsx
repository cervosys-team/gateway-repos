import { useState, ComponentType } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  Layers,
  GraduationCap,
  KeyRound,
  FileCheck2,
  Users2,
  TrendingUp,
  Award,
  Zap,
  Globe,
  Database
} from 'lucide-react';

interface FeatureItem {
  id: string;
  icon: ComponentType<any>;
  title: string;
  sub: string;
  desc: string;
  color: string;
  accent: string;
  details: {
    title: string;
    description: string;
    bulletPoints: string[];
    technicalSnippet: string;
    visualMockupType: 'pipeline' | 'courses' | 'sso';
  };
}

export default function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState<string>('internship');

  const features: FeatureItem[] = [
    {
      id: 'internship',
      icon: Briefcase,
      title: 'Internship Management',
      sub: 'Platform: Interngo',
      desc: 'Seamless student onboarding, regulatory document preparation, real-time weekly monitoring, and structured evaluator reports in a transparent dashboard.',
      color: 'from-indigo-650 to-purple-650',
      accent: 'indigo',
      details: {
        title: 'Complete Lifecycle Supervision',
        description:
          'Interngo automates the complex compliance administrative framework that institutions and internship hosts struggle with daily.',
        bulletPoints: [
          'Pre-approved legal agreements between universities and host enterprises.',
          'Automated timesheets and student log submission with supervisor feedback cycles.',
          'Rubric-based final evaluations and academic grading report exports.',
          'Immediate verification certificates recognized by compliance boards.'
        ],
        technicalSnippet: 'STATUS: ACTIVE • ACTIVE PARTNERS: 230+ ACADEMIC ORGS',
        visualMockupType: 'pipeline'
      }
    },
    {
      id: 'learning',
      icon: GraduationCap,
      title: 'Digital Learning',
      sub: 'Platform: NexaLearn',
      desc: 'Modern academy courses, adaptive module frameworks, interactive custom assessments, immediate certification paths, and long-term diagnostic analytics.',
      color: 'from-cyan-600 to-indigo-500',
      accent: 'cyan',
      details: {
        title: 'Adaptive High-Density Academics',
        description:
          'NexaLearn prepares students for the rapid shifting requirements of modern engineering, operational, and design workspaces.',
        bulletPoints: [
          'Interactive coding environments and instant assessment feedback engines.',
          'State-of-the-art diagnostic reporting mapping weak knowledge areas.',
          'High-value micro-credentials customizable by partner academic institutions.',
          'Interactive lesson pathways designed directly by industry veterans.'
        ],
        technicalSnippet: 'LATENCY: <50ms • COURSES OUTLINE: 450+ TOPICS INGESTED',
        visualMockupType: 'courses'
      }
    },
    {
      id: 'integrated',
      icon: Layers,
      title: 'Integrated Experience',
      sub: 'Platform: CervoSys Core',
      desc: 'High-speed coordinated portal connection, Single-Sign-On authorization, and immediate automatic transition of completed courses to qualified internship opportunities.',
      color: 'from-violet-600 to-sky-500',
      accent: 'violet',
      details: {
        title: 'Two Systems. One Student Journey.',
        description:
          'The CervoSys Core layer bridges coursework and employment, eliminating boundaries between academy learning and professional hiring.',
        bulletPoints: [
          'Unified Single-Sign-On credentials for seamless access to both applications.',
          'Automatic internship recommendation based on NexaLearn courses completed.',
          'Integrated university mentor workspace tracking both curricular and practical growth.',
          'Ecosystem pipeline minimizing document verification administrative bottlenecks.'
        ],
        technicalSnippet: 'SSO DEPLOYED: oauth2-auth-server • INTEGRITY VERIFIED',
        visualMockupType: 'sso'
      }
    }
  ];

  const currentFeature = features.find((f) => f.id === activeFeature) || features[0];

  return (
    <section id="features" className="relative py-24 sm:py-32 scroll-mt-12">
      {/* Visual background flares */}
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[300px] h-[300px] bg-sky-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Ecosystem Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white mb-4 mt-4">
            Unified Professional Education
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Explore the specialized features designed to streamline academic pathways, from
            initial course enrollments through completed industry internships.
          </p>
        </div>

        {/* Feature Cards Grid (Clickable selectors) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {features.map((item) => {
            const Icon = item.icon;
            const isSelected = activeFeature === item.id;
            return (
              <button
                key={item.id}
                id={`feature-card-${item.id}`}
                onClick={() => setActiveFeature(item.id)}
                className={`text-left relative flex flex-col p-6 rounded-3xl border transition-all duration-300 focus:outline-none ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#1c223c] to-[#0d1123] border-indigo-500/40 shadow-xl shadow-indigo-950/20 shadow-[0_0_25px_rgba(99,102,241,0.1)]'
                    : 'bg-slate-900/40 hover:bg-slate-900/60 border-white/5 hover:border-white/10'
                }`}
              >
                {/* Glowing subtle circle for selected */}
                {isSelected && (
                  <div className="absolute top-4 right-4 flex items-center justify-center w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                )}

                <div
                  className={`p-3.5 rounded-2xl w-fit mb-5 ${
                    isSelected
                      ? 'bg-gradient-to-tr from-indigo-500/15 to-sky-500/15 border border-indigo-500/30 text-sky-300'
                      : 'bg-white/5 text-slate-400 group-hover:text-white transition-colors border border-white/5'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <div className="text-[11px] font-mono font-semibold tracking-wider text-indigo-400/80 uppercase mb-1">
                  {item.sub}
                </div>

                <h3 className="font-sans font-bold text-lg md:text-xl text-white mb-3">
                  {item.title}
                </h3>

                <p className="font-sans text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>

                {/* Learn more interactive trigger */}
                <span
                  className={`text-xs font-semibold font-sans mt-5 flex items-center gap-1.5 transition-colors ${
                    isSelected ? 'text-sky-450' : 'text-slate-400 group-hover:text-slate-350'
                  }`}
                >
                  {isSelected ? 'Viewing System Detail' : 'Explore Platform Specs'}
                  <motion.span
                    animate={{ x: isSelected ? 4 : 0 }}
                    transition={{ repeat: isSelected ? Infinity : 0, repeatType: 'reverse', duration: 0.6 }}
                  >
                    ❯
                  </motion.span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Detailed Showcase View with Animated Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFeature}
            id="feature-details-panel"
            className="bg-slate-950/40 border border-white/5 rounded-3xl p-6 sm:p-8 lg:p-10 backdrop-blur-xl"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Product Specifications */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-mono text-cyan-400 font-semibold bg-cyan-950/40 border border-cyan-500/20 px-2.5 py-1 rounded-md uppercase tracking-wider">
                    Specifications Panel
                  </span>
                  <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight mt-3 mb-2">
                    {currentFeature.details.title}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {currentFeature.details.description}
                  </p>
                </div>

                <div className="h-px bg-white/10" />

                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                    Core Capabilities Include:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
                    {currentFeature.details.bulletPoints.map((pt, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <FileCheck2 className="w-4 h-4 text-emerald-450 mt-0.5 flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* High-Fidelity Visual Component Simulator */}
              <div className="lg:col-span-5 bg-[#0a0f1d] border border-white/5 rounded-2xl p-5 font-mono text-xs text-slate-350 shadow-inner relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl pointer-events-none" />

                {/* Panel bar */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  </div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                    {currentFeature.details.technicalSnippet}
                  </span>
                </div>

                {/* Display different visual simulators based on type */}
                {currentFeature.details.visualMockupType === 'pipeline' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-2.5 bg-slate-900 border border-white/5 rounded-lg">
                      <span className="text-slate-405 font-bold">Onboarding Flow</span>
                      <span className="text-emerald-400 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                        VERIFIED COMPLIANT
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 pl-1">
                        <span>Institution Agreement</span>
                        <span className="text-slate-500 text-[10px]">100% Signed</span>
                      </div>
                      <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div className="h-full bg-slate-350 w-full" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 pl-1">
                        <span>Host Safety Audit</span>
                        <span className="text-slate-500 text-[10px]">100% Approved</span>
                      </div>
                      <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div className="h-full bg-slate-350 w-full" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 pl-1">
                        <span>Student Insurance Docs</span>
                        <span className="text-amber-300 text-[10px] flex items-center gap-1 animate-pulse">
                          Pending Host Receipt
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 w-3/4" />
                      </div>
                    </div>
                  </div>
                )}

                {currentFeature.details.visualMockupType === 'courses' && (
                  <div className="space-y-3">
                    <div className="text-[11px] text-slate-400 pb-1">
                      Platform Diagnostic Engine Ingest:
                    </div>

                    <div className="p-2 bg-slate-900/80 border border-white/5 rounded-lg flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full border border-sky-500/20 bg-sky-500/10 flex items-center justify-center font-bold text-sky-400 text-[11px]">
                        98%
                      </div>
                      <div>
                        <p className="font-bold text-slate-200">Interactive Coding Ingest</p>
                        <p className="text-[10px] text-slate-505">Python Systems Logic</p>
                      </div>
                    </div>

                    <div className="p-2 bg-slate-900/80 border border-white/5 rounded-lg flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full border border-purple-500/20 bg-purple-500/10 flex items-center justify-center font-bold text-purple-400 text-[11px]">
                        84%
                      </div>
                      <div>
                        <p className="font-bold text-slate-200">Azure Systems Operation</p>
                        <p className="text-[10px] text-slate-505">Cloud Architecture Frameworks</p>
                      </div>
                    </div>

                    <div className="p-2 bg-slate-900/80 border border-white/5 rounded-lg flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full border border-emerald-500/20 bg-emerald-500/10 flex items-center justify-center font-bold text-emerald-400 text-[11px]">
                        72%
                      </div>
                      <div>
                        <p className="font-bold text-slate-200">Interactive Project Mockup</p>
                        <p className="text-[10px] text-slate-505">Continuous Git Deployment Models</p>
                      </div>
                    </div>
                  </div>
                )}

                {currentFeature.details.visualMockupType === 'sso' && (
                  <div className="space-y-3.5">
                    <div className="p-3 bg-slate-950/80 rounded-xl border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <KeyRound className="w-4 h-4 text-violet-400" />
                        <div>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">SSO Identity</p>
                          <p className="text-xs text-white font-bold">CervoSys Auth Token</p>
                        </div>
                      </div>
                      <span className="text-[9px] bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 font-bold px-1.5 py-0.5 rounded font-mono uppercase tracking-wide">
                        Verified
                      </span>
                    </div>

                    <div className="border border-white/5 rounded-xl p-3 bg-slate-900/60 font-mono text-[10px] space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Client Source:</span>
                        <span className="text-slate-300">Gateway Portal</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Routing Target:</span>
                        <span className="text-cyan-400">nexalearn.cervosys.app</span>
                      </div>
                      <div className="flex justify-between text-indigo-300">
                        <span>Shared Claims:</span>
                        <span>[email, name, roles, completion_keys]</span>
                      </div>
                    </div>

                    <div className="text-[9px] text-slate-500 italic text-center">
                      Auto-sync claims in real-time across database shards.
                    </div>
                  </div>
                )}

              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
