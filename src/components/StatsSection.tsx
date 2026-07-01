import { useState, useEffect, useRef, ComponentType } from 'react';
import { motion, useInView } from 'motion/react';
import {
  TrendingUp,
  Award,
  Users2,
  Briefcase,
  BookOpen
} from 'lucide-react';

interface StatItem {
  id: string;
  label: string;
  target: number;
  suffix: string;
  prefix: string;
  description: string;
  icon: ComponentType<any>;
  color: string;
}

export default function StatsSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const [internships, setInternships] = useState(0);
  const [students, setStudents] = useState(0);
  const [modules, setModules] = useState(0);
  const [rate, setRate] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const duration = 2000; // 2 seconds animation

    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);

      // Easing math
      const easeProgress = 1 - Math.pow(1 - progress, 3); // cubic ease out

      setInternships(Math.floor(easeProgress * 1240));
      setStudents(Math.floor(easeProgress * 45800));
      setModules(Math.floor(easeProgress * 6820));
      setRate(parseFloat((easeProgress * 94.6).toFixed(1)));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView]);

  const statsList: StatItem[] = [
    {
      id: 'programs',
      label: 'Internship Programs',
      target: 1240,
      suffix: '+',
      prefix: '',
      description: 'Active partnerships established with leading global enterprises.',
      icon: Briefcase,
      color: 'text-indigo-400'
    },
    {
      id: 'students',
      label: 'Active Students',
      target: 45800,
      suffix: '+',
      prefix: '',
      description: 'Unified learners preparing and monitoring work terms daily.',
      icon: Users2,
      color: 'text-sky-400'
    },
    {
      id: 'modules',
      label: 'Learning Modules',
      target: 6820,
      suffix: '+',
      prefix: '',
      description: 'Curricula topics instantly available for course assessments.',
      icon: BookOpen,
      color: 'text-purple-400'
    },
    {
      id: 'rate',
      label: 'Completion Rate',
      target: 95,
      suffix: '%',
      prefix: '',
      description: 'Onboarding accuracy and certification rates across disciplines.',
      icon: Award,
      color: 'text-emerald-400'
    }
  ];

  const getStatVal = (id: string) => {
    switch (id) {
      case 'programs':
        return internships.toLocaleString();
      case 'students':
        return students.toLocaleString();
      case 'modules':
        return modules.toLocaleString();
      case 'rate':
        return rate;
      default:
        return 0;
    }
  };

  return (
    <section id="stats" ref={containerRef} className="relative py-24 scroll-mt-12">
      <div className="absolute inset-0 bg-[#06112c]/20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400">
            Ecosystem Metrics
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-white mt-3 mb-4">
            Scale and Performance
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            CervoSys continues to empower institutions globally by verifying student credentials and driving secure internship placements.
          </p>
        </div>

        {/* 4-Bento Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {statsList.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                className="relative bg-slate-900/40 backdrop-blur-md border border-white/5 hover:border-white/10 p-6 rounded-[24px] shadow-lg flex flex-col justify-between overflow-hidden"
                style={{ contentVisibility: 'auto' }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Decorative absolute glow */}
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold text-slate-505 uppercase tracking-wider">
                      Telemetry {i + 1}
                    </span>
                    <div className={`p-2 bg-white/5 rounded-xl border border-white/5 ${stat.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-2 flex items-baseline">
                    <span className="font-mono">{getStatVal(stat.id)}</span>
                    <span className="text-indigo-400 font-sans text-xl ml-0.5">{stat.suffix}</span>
                  </h3>

                  <h4 className="font-sans font-bold text-slate-205 text-sm sm:text-base leading-snug mb-2">
                    {stat.label}
                  </h4>
                </div>

                <p className="text-xs text-slate-404 leading-relaxed mt-4 pt-4 border-t border-white/5 font-sans">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Telemetry Graph Overlay (Aesthetic micro-charting) */}
        <div className="mt-16 bg-[#0c1228]/40 border border-white/5 rounded-3xl p-6 sm:p-8 max-w-5xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-xs font-mono text-teal-400 font-bold mb-3 bg-teal-550/10 border border-teal-500/25 px-2.5 py-1 rounded w-fit uppercase">
                <TrendingUp className="w-3.5 h-3.5" /> High Placement Success
              </div>
              <h3 className="text-xl font-bold font-sans text-white mb-2 leading-tight">
                98.4% Integration Success Rate
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Our dynamic pairing system monitors student assessment scores on NexaLearn and matches them immediately with compliance logs of internship proposals.
              </p>
            </div>

            <div className="lg:col-span-8">
              {/* Render an elegant, custom scalable SVG line graph representative of growth */}
              <div className="h-28 w-full bg-[#05091a] rounded-2xl border border-white/5 p-4 flex flex-col justify-between relative">
                {/* SVG lines */}
                <div className="absolute inset-0 p-4">
                  <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2"/>
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                    
                    {/* Grid lines */}
                    <line x1="0" y1="20%" x2="100%" y2="20%" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3"/>
                    <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3"/>
                    <line x1="0" y1="80%" x2="100%" y2="80%" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3"/>

                    {/* Gradient Area under curve */}
                    <path
                      d="M 0 65 Q 40 50, 80 40 T 160 30 T 240 50 T 320 20 T 400 10 T 480 35 T 560 5 T 640 12 L 640 80 L 0 80 Z"
                      fill="url(#chart-glow)"
                      className="w-full h-full"
                    />

                    {/* Smooth curving graph line */}
                    <path
                      d="M 0 65 Q 40 50, 80 40 T 160 30 T 240 50 T 320 20 T 400 10 T 480 35 T 560 5 T 640 12"
                      fill="none"
                      stroke="url(#gradient-line)"
                      strokeWidth="2.5"
                      className="w-full h-full"
                    />

                    <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366f1"/>
                      <stop offset="100%" stopColor="#38bdf8"/>
                    </linearGradient>
                  </svg>
                </div>

                {/* Growth legend */}
                <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 relative z-10">
                  <span>Q1 2025</span>
                  <span>Q2 2025</span>
                  <span>Q3 2025</span>
                  <span>Q4 2025</span>
                  <span>Q1 2026 (CURRENT)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
