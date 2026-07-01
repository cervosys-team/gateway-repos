import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Award,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  FileText,
  UserCheck,
  Building,
  RotateCcw
} from 'lucide-react';

interface CareerPath {
  id: string;
  emoji: string;
  title: string;
  nexaCourse: string;
  interngoRole: string;
  hostCompany: string;
  quizQuestion: string;
  quizOptions: string[];
  quizCorrectIndex: number;
}

const CAREER_TRACKS: CareerPath[] = [
  {
    id: 'ai-specialist',
    emoji: '🛰️',
    title: 'AI Systems Specialist',
    nexaCourse: 'Applied Deep Neural Architectures',
    interngoRole: 'Cognitive Computing Placement Specialist',
    hostCompany: 'CognitiveLabs Ltd.',
    quizQuestion: 'Which network architecture is commonly selected for sequential token forecasting?',
    quizOptions: ['Standard Decoupled Convolution (CNN)', 'Decoder-Only Attention Transformer', 'Bidirectional Radial Basis Multi-Layer'],
    quizCorrectIndex: 1,
  },
  {
    id: 'fullstack-dev',
    emoji: '💻',
    title: 'Fullstack Engineer',
    nexaCourse: 'Vite & High-Density Microservices',
    interngoRole: 'Core Systems Cloud Intern',
    hostCompany: 'Linear Apps Corp.',
    quizQuestion: 'In a stateless service setup, where should user session verification tokens reside?',
    quizOptions: ['Secure HTTP-Only Cookies', 'In-Memory Server System Globals', 'Local System File Overwrites'],
    quizCorrectIndex: 0,
  },
  {
    id: 'ux-designer',
    emoji: '🎨',
    title: 'Interaction Designer',
    nexaCourse: 'Enterprise SaaS Architectural Design Systems',
    interngoRole: 'Senior Product Experience Analyst Intern',
    hostCompany: 'Notion Labs Inc.',
    quizQuestion: 'Which principle emphasizes giving immediate visual feedback upon cursor click actions?',
    quizOptions: ['Aesthetic-Usability Proximity', 'Fitt\'s Target Target Law', 'Responsive Interaction Feedforward'],
    quizCorrectIndex: 2,
  },
];

export default function PathwaysSandbox() {
  const [selectedTrack, setSelectedTrack] = useState<CareerPath>(CAREER_TRACKS[0]);
  const [simulationStep, setSimulationStep] = useState<keyof typeof STAGES>('curriculum');
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizComplete, setQuizComplete] = useState<boolean>(false);
  const [quizError, setQuizError] = useState<boolean>(false);

  const handleTrackChange = (track: CareerPath) => {
    setSelectedTrack(track);
    setSimulationStep('curriculum');
    setQuizAnswer(null);
    setQuizComplete(false);
    setQuizError(false);
  };

  const handleAnswerSubmit = (optionIndex: number) => {
    setQuizAnswer(optionIndex);
    if (optionIndex === selectedTrack.quizCorrectIndex) {
      setQuizComplete(true);
      setQuizError(false);
      setTimeout(() => {
        setSimulationStep('assessment');
      }, 1000);
    } else {
      setQuizError(true);
    }
  };

  const handleRestart = () => {
    setSimulationStep('curriculum');
    setQuizAnswer(null);
    setQuizComplete(false);
    setQuizError(false);
  };

  const STAGES = {
    curriculum: {
      stepNo: 1,
      label: 'Academic Prep (NexaLearn)',
      desc: 'Complete modular training program tailored to system needs.',
    },
    assessment: {
      stepNo: 2,
      label: 'Ecosystem Diagnostics',
      desc: 'Verify knowledge profile matches pre-approved criteria.',
    },
    onboard: {
      stepNo: 3,
      label: 'Onboarding (Interngo)',
      desc: 'Generate legal contracts, verify indemnity, and assign course credits.',
    },
    placement: {
      stepNo: 4,
      label: 'Employment Coordinated',
      desc: 'Secure active workspace with direct supervisor evaluation portal.',
    },
  };

  return (
    <section id="simulator" className="relative py-24 scroll-mt-12 bg-slate-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#a855f7] bg-[#a855f7]/10 px-3 py-1 rounded-full border border-[#a855f7]/20">
            Interactive Classroom
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-white mt-4 mb-4">
            Ecosystem Pathway Simulator
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Select a tailored academic track below and explore how NexaLearn curriculums bridge compliance checks on Interngo.
          </p>
        </div>

        {/* Simulator Dashboard Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Left Panel: Track Selectors */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">
                Choose Student Path:
              </span>
              {CAREER_TRACKS.map((track) => (
                <button
                  key={track.id}
                  id={`track-btn-${track.id}`}
                  onClick={() => handleTrackChange(track)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center gap-3 relative overflow-hidden ${
                    selectedTrack.id === track.id
                      ? 'bg-slate-900 border-indigo-500/40 shadow-lg'
                      : 'bg-slate-900/30 hover:bg-slate-900/60 border-white/5 hover:border-white/10'
                  }`}
                >
                  <span className="text-2xl">{track.emoji}</span>
                  <div>
                    <h3 className="text-sm font-bold text-white font-sans">{track.title}</h3>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5 mt-y">
                      Host: {track.hostCompany}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Micro Explainer card */}
            <div className="bg-[#0b0f1d]/60 border border-white/5 p-4 rounded-2xl">
              <div className="flex gap-2 items-start text-xs text-indigo-300">
                <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5 text-indigo-400 animate-pulse" />
                <span>
                  The ecosystem matches learning scores with available positions, bypassing generic manual application reviews.
                </span>
              </div>
            </div>
          </div>

          {/* Right Panel: Interactive Step Sandbox */}
          <div className="lg:col-span-8 bg-slate-900/40 border border-white/5 backdrop-blur-xl rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Stepper Header Timeline */}
              <div className="grid grid-cols-4 gap-2 mb-8 border-b border-white/5 pb-6">
                {(Object.keys(STAGES) as Array<keyof typeof STAGES>).map((stageKey) => {
                  const stage = STAGES[stageKey];
                  const isActive = simulationStep === stageKey;
                  const isDone = stage.stepNo < STAGES[simulationStep].stepNo;
                  return (
                    <div key={stageKey} className="text-center relative">
                      <div
                        className={`w-7 h-7 mx-auto rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 mb-2 ${
                          isActive
                            ? 'bg-indigo-650 text-white border border-indigo-455 shadow-lg shadow-indigo-600/30 scale-105'
                            : isDone
                            ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-slate-950 text-slate-404'
                        }`}
                      >
                        {isDone ? '✓' : stage.stepNo}
                      </div>
                      <span
                        className={`text-[9px] sm:text-[10px] block font-semibold transition-colors duration-300 ${
                          isActive ? 'text-white font-medium' : 'text-slate-500'
                        }`}
                      >
                        {stage.label.split(' ')[0]}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Step Interactive Content Area */}
              <AnimatePresence mode="wait">
                {simulationStep === 'curriculum' && (
                  <motion.div
                    key="curriculum"
                    className="space-y-5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div>
                      <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider font-mono">
                        Active Coursework Module • NexaLearn
                      </span>
                      <h3 className="text-lg font-bold font-sans text-slate-100 mt-1">
                        {selectedTrack.nexaCourse}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        To pass this module and qualify for employment matching, answer the assessment challenge below:
                      </p>
                    </div>

                    <div className="bg-[#0b0f1c] border border-cyan-500/10 p-4 rounded-xl space-y-3 font-sans">
                      <p className="text-xs font-semibold text-slate-300">
                        {selectedTrack.quizQuestion}
                      </p>
                      
                      <div className="space-y-2">
                        {selectedTrack.quizOptions.map((opt, oIdx) => (
                          <button
                            key={oIdx}
                            onClick={() => handleAnswerSubmit(oIdx)}
                            disabled={quizComplete}
                            className={`w-full text-left p-3 text-xs rounded-lg border transition-all flex items-center justify-between ${
                              quizAnswer === oIdx
                                ? oIdx === selectedTrack.quizCorrectIndex
                                  ? 'bg-emerald-500/15 border-emerald-552 text-emerald-300'
                                  : 'bg-red-500/15 border-red-552 text-red-300'
                                : 'bg-slate-950 hover:bg-slate-900 border-white/5 text-slate-300'
                            }`}
                          >
                            <span>{opt}</span>
                            {quizAnswer === oIdx && oIdx === selectedTrack.quizCorrectIndex && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                            )}
                          </button>
                        ))}
                      </div>

                      {quizError && (
                        <p className="text-[11px] text-red-400 font-mono text-center">
                          Incorrect parameter alignment. Review module materials and retry!
                        </p>
                      )}

                      {quizComplete && (
                        <p className="text-[11px] text-emerald-400 font-mono text-center animate-pulse">
                          Module Assessment Complete! Forwarding status claims...
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}

                {simulationStep === 'assessment' && (
                  <motion.div
                    key="assessment"
                    className="space-y-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div>
                      <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider font-mono">
                        Verification Verified • Core Layer
                      </span>
                      <h3 className="text-lg font-bold font-sans text-slate-100 mt-1 flex items-center gap-2">
                        Diagnostic Certificate Issued <Award className="w-5 h-5 text-amber-400 fill-amber-400/20" />
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Your coursework credentials have been parsed. A digitally signed cryptographic claim has been appended securely to your academic profile.
                      </p>
                    </div>

                    <div className="bg-[#05070e] border border-emerald-500/20 rounded-2xl p-6 text-center max-w-sm mx-auto space-y-4 font-sans">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-200">COGNITIVE COMPLIANCE CLAIM</h4>
                        <p className="text-[10px] text-slate-500 mt-1 font-mono">
                          ID: CRV_SSO_932943_X3
                        </p>
                      </div>
                      <div className="text-[11px] text-emerald-400 font-mono bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                        Status: Coursework Approved for {selectedTrack.title}
                      </div>

                      <button
                        onClick={() => setSimulationStep('onboard')}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 transition-all font-sans"
                      >
                        Initiate Interngo Onboarding <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {simulationStep === 'onboard' && (
                  <motion.div
                    key="onboard"
                    className="space-y-5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div>
                      <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider font-mono">
                        Host Verification Queue • Interngo
                      </span>
                      <h3 className="text-lg font-bold font-sans text-slate-100 mt-1">
                        Review Legal and Indemnity Records
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Before starting work, Interngo ensures state regulatory agreements are generated.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-3 bg-slate-950 rounded-xl border border-white/5 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-sky-400" />
                        <div>
                          <p className="text-[11px] text-slate-200 font-bold">University Tri-Party Agreement</p>
                          <p className="text-[9px] text-emerald-400">Generated & Ready</p>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-xl border border-white/5 flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-purple-400" />
                        <div>
                          <p className="text-[11px] text-slate-200 font-bold">Academic Mentor Assigned</p>
                          <p className="text-[9px] text-emerald-400">Prof. Edwards Assigned</p>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-xl border border-white/5 flex items-center gap-2">
                        <Building className="w-4 h-4 text-indigo-400" />
                        <div>
                          <p className="text-[11px] text-slate-200 font-bold">Safety Assessment</p>
                          <p className="text-[9px] text-emerald-400">Automatic Match Success</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => setSimulationStep('placement')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl text-white bg-gradient-to-r from-emerald-600 to-teal-550 hover:brightness-110 shadow-lg shadow-emerald-500/10 transition-all font-sans"
                      >
                        Finalize Placement Gateway ❯
                      </button>
                    </div>
                  </motion.div>
                )}

                {simulationStep === 'placement' && (
                  <motion.div
                    key="placement"
                    className="space-y-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div>
                      <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider font-mono">
                        Secure Work placement Connected
                      </span>
                      <h3 className="text-lg font-bold font-sans text-slate-100 mt-1">
                        Active Workspace Dashboard
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        Simulation successful! The candidate profile is now fully connected with {selectedTrack.hostCompany} for the position of:
                      </p>
                    </div>

                    <div className="bg-[#05070e] border border-indigo-500/30 rounded-2xl p-6 text-center max-w-sm mx-auto space-y-4 font-sans">
                      <div className="w-12 h-12 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
                        <Building className="w-6 h-6 animate-bounce" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white">{selectedTrack.hostCompany}</h4>
                        <p className="text-xs text-indigo-300 font-mono mt-1 font-bold">
                          {selectedTrack.interngoRole}
                        </p>
                      </div>
                      
                      <div className="text-[11px] text-indigo-300 font-mono bg-indigo-500/10 p-2.5 rounded-lg border border-indigo-500/20 space-y-0.5">
                        <div className="flex justify-between">
                          <span>Verification:</span>
                          <span className="text-emerald-400 font-bold">CERVOSYS_VALID</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Compliance Status:</span>
                          <span className="text-emerald-400 font-bold">100% SECURE</span>
                        </div>
                      </div>

                      <button
                        onClick={handleRestart}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl text-slate-350 bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-sans"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Simulation Run Complete
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Simulated Logs Output */}
            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500">
              <span className="font-mono">HOST_SSO_NODE_CLAIM: AUTHENTICATED</span>
              <span className="font-mono">REF: CervoSys-CoreV4.0</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
