import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  GraduationCap,
  BookOpen,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Lock,
  ChevronRight,
  ShieldCheck,
  Star,
  Zap,
  BookMarked
} from 'lucide-react';

export default function HeroSection() {
  // Live mock state for Interngo card
  const [interngoStage, setInterngoStage] = useState<'Prep' | 'Onboard' | 'Monitor' | 'Ready'>('Prep');
  const [interngoStudents, setInterngoStudents] = useState([
    { name: 'Sarah Jenkins', role: 'UX Research', initials: 'SJ', stage: 'Prep' },
    { name: 'Marcus Vance', role: 'Full Stack', initials: 'MV', stage: 'Onboard' },
    { name: 'Kira Nagata', role: 'ML Eng', initials: 'KN', stage: 'Monitor' },
  ]);

  // Live mock state for NexaLearn card
  const [nexaProgress, setNexaProgress] = useState(68);
  const [nexaCertified, setNexaCertified] = useState(false);
  const [lessonIndex, setLessonIndex] = useState(3);
  const totalLessons = 5;

  const handleAdvanceInterngo = () => {
    // Moves Sarah Jenkins between Prep -> Onboard -> Monitor -> Ready
    setInterngoStudents((prev) => {
      return prev.map((s) => {
        if (s.name === 'Sarah Jenkins') {
          let nextStage: 'Prep' | 'Onboard' | 'Monitor' | 'Ready' = 'Onboard';
          if (s.stage === 'Prep') nextStage = 'Onboard';
          else if (s.stage === 'Onboard') nextStage = 'Monitor';
          else if (s.stage === 'Monitor') nextStage = 'Ready';
          else nextStage = 'Prep';
          return { ...s, stage: nextStage };
        }
        return s;
      });
    });
  };

  const handleNexaCompleteLesson = () => {
    if (nexaCertified) {
      setNexaProgress(68);
      setNexaCertified(false);
      setLessonIndex(3);
      return;
    }

    if (lessonIndex < totalLessons) {
      setLessonIndex(prev => prev + 1);
      setNexaProgress(prev => {
        const next = Math.round(((lessonIndex + 1) / totalLessons) * 100);
        if (next >= 100) {
          setNexaCertified(true);
          return 100;
        }
        return next;
      });
    }
  };

  return (
    <section
      id="gateway"
      className="relative min-h-screen pt-32 pb-24 overflow-hidden flex flex-col justify-center"
    >
      {/* Decorative Gradient Orb behind main viewport */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-indigo-500/10 via-sky-500/5 to-purple-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -top-10 -right-20 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-[60%] -left-20 w-[450px] h-[450px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        {/* Top Mini Badge */}
        <div className="flex justify-center mb-6">
          <motion.div
            id="hero-badge"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-xs font-semibold text-sky-300 font-sans tracking-wide">
              Unified Academic Gateway V4.0
            </span>
          </motion.div>
        </div>

        {/* Hero Headers */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1
            id="hero-headline"
            className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight text-white leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            One Portal for Learning &{' '}<br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
              Internship Excellence
            </span>
          </motion.h1>

          <motion.p
            id="hero-subheadline"
            className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Access your internship management and e-learning platforms through a unified digital
            ecosystem. Transition seamlessly from course prep to professional workspace.
          </motion.p>
        </div>

        {/* Unified Two Interactive Gateway Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Card 1: Interngo */}
          <motion.div
            id="gateway-card-interngo"
            className="group relative flex flex-col justify-between bg-slate-900/50 backdrop-blur-xl border border-white/5 hover:border-indigo-500/30 rounded-3xl p-6 sm:p-8 transition-all duration-350 shadow-2xl overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            whileHover={{ y: -8 }}
          >
            {/* Top decorative spotlight */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all pointer-events-none" />

            <div>
              {/* Header inside Interngo Card */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-2xl">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-2xl text-white tracking-tight flex items-center gap-2">
                      Interngo
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-full font-bold">
                        Internships
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">interngo.cervosys.app</p>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                Internship management platform built to coordinate student onboarding, regulatory preparation, professional monitoring, and final progress reporting.
              </p>

              {/* HIGH-FIDELITY INTERACTIVE MOCKUP: Interngo Dashboard State */}
              <div className="bg-[#0b101e]/80 border border-indigo-500/15 rounded-2xl p-4 mb-8 font-sans">
                {/* Micro header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/5 text-[11px] text-indigo-300/80 uppercase tracking-widest font-mono">
                  <span>Student Readiness Pipeline</span>
                  <span className="text-slate-400 text-[10px]">Real-Time Monitor</span>
                </div>

                {/* Pipeline visual lanes */}
                <div className="grid grid-cols-4 gap-1.5 text-center text-[10px] font-mono text-slate-400 mb-4 bg-slate-950/40 p-1.5 rounded-lg border border-white/5">
                  <div className={`p-1 rounded ${interngoStudents[0].stage === 'Prep' ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-bold' : ''}`}>Prep</div>
                  <div className={`p-1 rounded ${interngoStudents[0].stage === 'Onboard' ? 'bg-amber-600/20 text-amber-300 border border-amber-500/30 font-bold' : ''}`}>Onboard</div>
                  <div className={`p-1 rounded ${interngoStudents[0].stage === 'Monitor' ? 'bg-cyan-600/20 text-cyan-300 border border-cyan-500/30 font-bold' : ''}`}>Monitor</div>
                  <div className={`p-1 rounded ${interngoStudents[0].stage === 'Ready' ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 font-bold' : ''}`}>Ready</div>
                </div>

                {/* Micro student cards */}
                <div className="space-y-2">
                  {interngoStudents.map((st) => (
                    <div key={st.name} className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-white/5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-bold text-white flex items-center justify-center font-mono">
                          {st.initials}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-200">{st.name}</p>
                          <p className="text-[10px] text-slate-400">{st.role}</p>
                        </div>
                      </div>

                      {/* State visualizer badge */}
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono border ${
                        st.stage === 'Prep' ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20' :
                        st.stage === 'Onboard' ? 'bg-amber-500/10 text-amber-300 border-amber-500/20' :
                        st.stage === 'Monitor' ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20' :
                        'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                      }`}>
                        {st.stage}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Interactable element inside mockup */}
                <div className="mt-3.5 pt-2 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">Click to run virtual workflow:</span>
                  <button
                    id="mock-interngo-advance"
                    onClick={(e) => {
                      e.preventDefault();
                      handleAdvanceInterngo();
                    }}
                    className="text-[10px] font-mono text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/35 px-2.5 py-1 rounded-md transition-all active:scale-95"
                  >
                    Advance S. Jenkins ❯
                  </button>
                </div>
              </div>
            </div>

            {/* Platform Direct Link Button */}
            <div>
              <a
                id="btn-launch-interngo"
                href="https://interngo.cervosys.app"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-2xl text-white bg-slate-900 hover:bg-slate-800 border border-indigo-500/40 hover:border-indigo-400 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.15)] transition-all active:scale-[0.98]"
              >
                Open Interngo Platform
                <ArrowRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center justify-center gap-1.5 mt-3 text-center text-xs text-slate-500 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400/80" /> Fully Secured Enterprise Gateway
              </div>
            </div>
          </motion.div>

          {/* Card 2: NexaLearn */}
          <motion.div
            id="gateway-card-nexalearn"
            className="group relative flex flex-col justify-between bg-slate-900/50 backdrop-blur-xl border border-white/5 hover:border-cyan-500/30 rounded-3xl p-6 sm:p-8 transition-all duration-350 shadow-2xl overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            whileHover={{ y: -8 }}
          >
            {/* Top decorative spotlight */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all pointer-events-none" />

            <div>
              {/* Header inside NexaLearn Card */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-2xl">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-2xl text-white tracking-tight flex items-center gap-2">
                      NexaLearn
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded-full font-bold">
                        E-Learning
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">nexalearn.cervosys.app</p>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                Modern high-density academy software for interactive coursework, assessments, immediate certifications, and continuous workplace educational development.
              </p>

              {/* HIGH-FIDELITY INTERACTIVE MOCKUP: NexaLearn Academic Progress */}
              <div className="bg-[#0b101e]/80 border border-cyan-500/15 rounded-2xl p-4 mb-8 font-sans relative">
                {/* Progress bar top */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] text-cyan-300/80 uppercase font-mono tracking-widest font-medium flex items-center gap-1.5">
                    <BookMarked className="w-3.5 h-3.5 text-cyan-300" /> Lesson {lessonIndex}/{totalLessons}
                  </span>
                  <span className="text-xs font-semibold text-white font-mono">{nexaProgress}% Finished</span>
                </div>

                {/* Dynamic visual slider */}
                <div className="h-2 w-full bg-slate-950/80 rounded-full overflow-hidden mb-4 border border-white/5">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full"
                    animate={{ width: `${nexaProgress}%` }}
                    transition={{ type: 'spring', stiffness: 80 }}
                  />
                </div>

                {/* Active module mini overview */}
                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 relative overflow-hidden">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[9px] bg-cyan-500/10 text-cyan-300 px-1.5 py-0.5 rounded font-mono border border-cyan-500/20">
                        CLOUD PLATFORMS
                      </span>
                      <h4 className="text-xs font-bold text-slate-200 mt-1.5">
                        Azure & AWS Security Architecture
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        Onboard compliance models and IAM frameworks
                      </p>
                    </div>

                    {/* Certification floating icon */}
                    <AnimatePresence>
                      {nexaCertified && (
                        <motion.div
                          className="absolute right-2 top-2 bg-gradient-to-tr from-amber-400 to-yellow-300 p-1.5 rounded-lg shadow-lg shadow-amber-500/20 text-slate-950"
                          initial={{ scale: 0, rotate: -45 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0 }}
                        >
                          <Star className="w-3.5 h-3.5 fill-current" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Interactable element inside mockup */}
                <div className="mt-3 pt-1 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">
                    {nexaCertified ? 'Simulation Ready!' : 'Advance your lessons:'}
                  </span>
                  <button
                    id="mock-nexalearn-complete"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNexaCompleteLesson();
                    }}
                    className={`text-[10px] font-mono px-2.5 py-1 rounded-md transition-all active:scale-95 border flex items-center gap-1 ${
                      nexaCertified
                        ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                        : 'bg-cyan-500/10 border-cyan-500/35 text-cyan-300 hover:bg-cyan-500/20'
                    }`}
                  >
                    {nexaCertified ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Start Over
                      </>
                    ) : (
                      <>
                        Complete Topic <ChevronRight className="w-3 h-3" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Platform Direct Link Button */}
            <div>
              <a
                id="btn-launch-nexalearn"
                href="https://nexalearn.cervosys.app"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-2xl text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:brightness-110 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.2)] transition-all active:scale-[0.98]"
              >
                Open NexaLearn Platform
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center justify-center gap-1.5 mt-3 text-center text-xs text-slate-500 font-mono">
                <Lock className="w-3.5 h-3.5 text-sky-400/80" /> Authorized SSO Access Enabled
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
