import React, { useState } from 'react';
import { X, Sparkles, Send, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SAMPLE_IDEAS, SampleIdea } from '../data/sampleIdeas';
import { MagneticButton } from './common/MagneticButton';

interface ValidationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitValidation: (idea: string, industry: string, region: string, targetStage: string) => void;
  isLoading: boolean;
}

export const ValidationModal: React.FC<ValidationModalProps> = ({
  isOpen,
  onClose,
  onSubmitValidation,
  isLoading,
}) => {
  const [ideaText, setIdeaText] = useState('');
  const [industry, setIndustry] = useState('Logistics & Supply Chain');
  const [region, setRegion] = useState('North America');
  const [targetStage, setTargetStage] = useState('Pre-Seed / Seed');

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && !isLoading) {
      onClose();
    }
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLoading) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isLoading, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaText.trim()) return;
    onSubmitValidation(ideaText, industry, region, targetStage);
  };

  const handleSelectSample = (sample: SampleIdea) => {
    setIdeaText(sample.description);
    setIndustry(sample.industry);
    setRegion(sample.region);
  };

  return (
    <AnimatePresence>
      <div
        onClick={handleBackdropClick}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="glass-panel border border-white/10 w-full max-w-2xl rounded-3xl shadow-[0_0_50px_rgba(168,85,247,0.25)] overflow-hidden flex flex-col max-h-[90vh] bg-slate-950/90"
        >
          {/* Modal Header */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-900/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-indigo-500 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                V
              </div>
              <div>
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white">
                  New Idea Validation Engine
                </h3>
                <p className="text-[10px] font-mono text-purple-300">Powered by Gemini 3.6 Flash</p>
              </div>
            </div>
            <button
              onClick={onClose}
              disabled={isLoading}
              className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 overflow-y-auto space-y-6">
            {/* Sample Prompts Banner */}
            <div>
              <label className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block mb-2.5 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-purple-400" />
                Quick Test Bench Prompts
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SAMPLE_IDEAS.slice(0, 4).map((sample, idx) => (
                  <motion.button
                    key={idx}
                    type="button"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectSample(sample)}
                    className="p-3 text-left bg-slate-900/60 hover:bg-purple-950/40 border border-white/10 hover:border-purple-500/40 transition-all rounded-xl cursor-pointer group"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-200 group-hover:text-purple-300 mb-1 font-sans">
                      <span>{sample.title}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.2 bg-purple-950/80 text-purple-300 border border-purple-500/30 rounded-md">
                        {sample.industry}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 line-clamp-1 font-sans">{sample.description}</p>
                  </motion.button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider block mb-2">
                  Describe Your Venture Concept <span className="text-rose-400">*</span>
                </label>
                <textarea
                  value={ideaText}
                  onChange={(e) => setIdeaText(e.target.value)}
                  placeholder="e.g., Peer-to-peer heavy industrial tool sharing marketplace for small construction contractors with IoT tracking and smart contract insurance..."
                  rows={4}
                  required
                  className="w-full p-3.5 bg-slate-900/80 border border-white/10 focus:border-purple-500/80 rounded-xl text-xs font-sans text-white placeholder-slate-500 outline-none transition-colors leading-relaxed shadow-inner"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    Industry Vertical
                  </label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-xs font-medium text-slate-200 outline-none focus:border-purple-500"
                  >
                    <option value="Logistics & Supply Chain">Logistics & Supply Chain</option>
                    <option value="FinTech & Payments">FinTech & Payments</option>
                    <option value="HealthTech & Bio">HealthTech & Bio</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="CleanTech & Energy">CleanTech & Energy</option>
                    <option value="B2B SaaS & Automation">B2B SaaS & Automation</option>
                    <option value="Consumer & Marketplace">Consumer & Marketplace</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    Target Region
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-xs font-medium text-slate-200 outline-none focus:border-purple-500"
                  >
                    <option value="North America">North America</option>
                    <option value="Europe / UK">Europe / UK</option>
                    <option value="LATAM">LATAM</option>
                    <option value="Asia Pacific">Asia Pacific</option>
                    <option value="Global / Remote">Global / Remote</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    Target Stage
                  </label>
                  <select
                    value={targetStage}
                    onChange={(e) => setTargetStage(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-xs font-medium text-slate-200 outline-none focus:border-purple-500"
                  >
                    <option value="Idea Phase">Idea Phase</option>
                    <option value="Pre-Seed / Seed">Pre-Seed / Seed</option>
                    <option value="MVP Built">MVP Built</option>
                    <option value="Early Traction">Early Traction</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <MagneticButton
                  type="submit"
                  disabled={isLoading || !ideaText.trim()}
                  className="w-full py-3.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 disabled:opacity-50 text-white font-bold rounded-xl uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.4)] border border-white/20"
                >
                  {isLoading ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin text-cyan-300" />
                      <span>Gemini 3.6 Synthesizing Market Report...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Generate Validation Report</span>
                    </>
                  )}
                </MagneticButton>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
