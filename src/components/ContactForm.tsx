import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Send,
  Building,
  Mail,
  User,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactForm({ isOpen, onClose }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    institution: '',
    role: 'administrator',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.institution.trim() || !formData.message.trim()) {
      setErrorText('Please fill out all required fields.');
      return;
    }

    if (!formData.email.includes('@')) {
      setErrorText('Please specify a valid academic or enterprise email address.');
      return;
    }

    setLoading(true);

    // Simulate sending info over HTTPS to backplane
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Reset form
      setFormData({
        name: '',
        email: '',
        institution: '',
        role: 'administrator',
        message: ''
      });
    }, 1500);
  };

  const handleResetSubmit = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            id="modal-backdrop"
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Lateral/Centered Glass Slider Container */}
          <motion.div
            id="modal-drawer"
            className="fixed inset-y-0 right-0 w-full max-w-lg bg-slate-950 border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-2xl z-[70] overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/5 mb-8">
                <div>
                  <h3 className="font-sans font-bold text-xl text-white tracking-tight flex items-center gap-2">
                    CervoSys Partnerships <Sparkles className="w-5 h-5 text-indigo-400 fill-indigo-400/10" />
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Onboard your academic institution or corporate placement network.
                  </p>
                </div>
                <button
                  id="modal-close-btn"
                  onClick={onClose}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {!submitted ? (
                /* Form view */
                <form id="contact-form" onSubmit={handleSubmit} className="space-y-5 font-sans">
                  {errorText && (
                    <motion.div
                      id="form-error"
                      className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-300 text-xs flex items-center gap-2"
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                      <span>{errorText}</span>
                    </motion.div>
                  )}

                  {/* Input 1: Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-350 block">Full Name *</label>
                    <div className="relative">
                      <div className="absolute left-3 inset-y-0 flex items-center text-slate-500">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        id="contact-inp-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Sarah Jenkins"
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-900 border border-white/10 rounded-xl text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Input 2: Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-350 block">Work / Academic Email *</label>
                    <div className="relative">
                      <div className="absolute left-3 inset-y-0 flex items-center text-slate-500">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        id="contact-inp-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="sjenkins@university.edu"
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-900 border border-white/10 rounded-xl text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Input 3: Institution */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-350 block">Institution / Organization Name *</label>
                    <div className="relative">
                      <div className="absolute left-3 inset-y-0 flex items-center text-slate-500">
                        <Building className="w-4 h-4" />
                      </div>
                      <input
                        id="contact-inp-institution"
                        type="text"
                        name="institution"
                        value={formData.institution}
                        onChange={handleInputChange}
                        placeholder="State Faculty of Engineering"
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-900 border border-white/10 rounded-xl text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Input 4: Role select */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-350 block">Your Ecosystem Role</label>
                    <select
                      id="contact-inp-role"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 text-sm bg-slate-900 border border-white/10 rounded-xl text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                    >
                      <option value="administrator">University Administrator / Director</option>
                      <option value="enterprise">Corporate Internship Host</option>
                      <option value="professor">Course Professor / Mentor</option>
                      <option value="student">Student / Inquirer</option>
                    </select>
                  </div>

                  {/* Input 5: Message */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-350 block">Partnership Details *</label>
                    <div className="relative">
                      <div className="absolute left-3 top-3 text-slate-500">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <textarea
                        id="contact-inp-message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Describe your student cohort size or enterprise placement requirements..."
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-900 border border-white/10 rounded-xl text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={loading}
                    className="w-full mt-6 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500 hover:brightness-110 shadow-lg shadow-indigo-500/20 active:scale-[0.98] disabled:opacity-50 transition-all font-sans cursor-pointer"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Verifying Request Gateway...
                      </span>
                    ) : (
                      <>
                        Request Ecosystem Demo <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Success View */
                <motion.div
                  id="contact-success"
                  className="space-y-6 text-center py-12 px-4 select-none font-sans"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-450 shadow-lg shadow-emerald-552/10">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white tracking-tight">Partnership Query Logged</h4>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                      Thank you! Our academic integration curators will evaluate your request and contact you within 24 business hours.
                    </p>
                  </div>
                  
                  <div className="bg-slate-900 border border-white/5 rounded-2xl p-4 text-xs text-left text-slate-350 divide-y divide-white/5 font-mono space-y-2">
                    <div className="flex justify-between py-1">
                      <span className="text-slate-500">Claims Token:</span>
                      <span className="text-sky-400">DEMO_REQ_VER_9240</span>
                    </div>
                    <div className="flex justify-between py-1 pt-2">
                      <span className="text-slate-500">Security Gate:</span>
                      <span className="text-emerald-400 text-[10px]">VERIFIED_APPROVED</span>
                    </div>
                  </div>

                  <button
                    id="contact-reset-btn"
                    onClick={handleResetSubmit}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-5 py-3 text-sm font-semibold rounded-xl text-white bg-slate-900 hover:bg-slate-800 border border-indigo-500/30 transition-all cursor-pointer"
                  >
                    Return to Ecosystem Portal
                  </button>
                </motion.div>
              )}
            </div>

            {/* Micro footer inside drawer */}
            <div className="text-[10px] text-slate-500 text-center font-mono mt-8 pt-4 border-t border-white/5">
              SECURED WITH TLS 1.3 CLIENT IDENTIFIER
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
