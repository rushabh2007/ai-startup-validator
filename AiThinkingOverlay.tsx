import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Bot, Cpu, CheckCircle2, Zap } from 'lucide-react';

interface AiThinkingOverlayProps {
  ideaSnippet?: string;
}

const THINKING_STEPS = [
  { text: "Deconstructing core problem & solution advantage...", icon: Bot },
  { text: "Calculating TAM, SAM & SOM market potential...", icon: Zap },
  { text: "Evaluating competitor heatmaps & market gaps...", icon: Cpu },
  { text: "Constructing unit economics & pricing tiers...", icon: Sparkles },
  { text: "Underwriting risk matrix & strategic recommendations...", icon: CheckCircle2 },
];

export const AiThinkingOverlay: React.FC<AiThinkingOverlayProps> = ({ ideaSnippet }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Step switcher interval
    const stepTimer = setInterval(() => {
      setCurrentStepIndex((prev) => (prev + 1) % THINKING_STEPS.length);
    }, 2200);

    // Progress bar smooth interval
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) return 98;
        return prev + Math.floor(Math.random() * 8) + 2;
      });
    }, 200);

    return () => {
      clearInterval(stepTimer);
      clearInterval(progressTimer);
    };
  }, []);

  const CurrentIcon = THINKING_STEPS[currentStepIndex].icon;

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-[550px] relative z-20">
      <div className="relative flex items-center justify-center mb-8">
        {/* Pulsing Outer Neon Rings */}
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-40 h-40 rounded-full bg-purple-600/20 blur-2xl pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-32 h-32 rounded-full bg-cyan-500/20 blur-xl pointer-events-none"
        />

        {/* Center Orb Icon */}
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 p-0.5 shadow-[0_0_40px_rgba(168,85,247,0.5)] relative flex items-center justify-center">
          <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center relative overflow-hidden">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent,rgba(168,85,247,0.4),transparent)]"
            />
            <CurrentIcon className="w-9 h-9 text-purple-300 relative z-10 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Title & Idea Snippet */}
      <h3 className="text-lg font-mono font-bold uppercase tracking-wider text-white mb-2 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
        Neural Venture Synthesis Active
      </h3>

      {ideaSnippet && (
        <p className="text-xs text-slate-400 font-sans max-w-md line-clamp-2 italic mb-6">
          "{ideaSnippet}"
        </p>
      )}

      {/* Animated Rotating Thinking Step */}
      <div className="h-10 mb-6 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStepIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 bg-slate-900/90 border border-purple-500/30 rounded-full text-xs font-mono font-bold text-cyan-300 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
          >
            <CurrentIcon className="w-4 h-4 text-purple-400" />
            <span>{THINKING_STEPS[currentStepIndex].text}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Bar Container */}
      <div className="w-full max-w-md space-y-2">
        <div className="flex justify-between items-center text-[11px] font-mono font-bold text-slate-400">
          <span className="flex items-center gap-1.5 text-purple-300">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
            SYNTHESIZING REPORT
          </span>
          <span className="text-cyan-400">{progress}%</span>
        </div>

        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/10 p-0.5">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-400 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.8)]"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  );
};
