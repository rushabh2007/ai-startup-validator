import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Bot, Database, Cpu } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full bg-slate-950/80 backdrop-blur-2xl border-t border-white/10 py-4 px-4 sm:px-8 text-xs text-slate-400 font-sans relative z-10 shadow-2xl flex-shrink-0"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Side System Badges */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 text-[11px] font-mono text-slate-400">
          <span className="flex items-center gap-1.5 font-bold text-slate-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            AI STARTUP VALIDATOR PRO v3.0
          </span>
          <span className="text-white/20 hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5 text-purple-300">
            <Bot className="w-3.5 h-3.5 text-purple-400" />
            GEMINI 3.6 FLASH
          </span>
        </div>

        {/* Center Text (Made with ❤️ by Rushabh Munot) */}
        <div className="flex items-center justify-center text-xs font-medium text-slate-300 font-sans tracking-wide">
          <span>Made with</span>
          <motion.span
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block mx-1.5 text-rose-500 text-sm"
            aria-label="love"
          >
            ❤️
          </motion.span>
          <span>by Rushabh Munot</span>
        </div>

        {/* Right Side Cloud & DB Indicators */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5 text-[11px] font-mono text-slate-400">
          <span className="flex items-center gap-1.5 text-cyan-300">
            <Database className="w-3.5 h-3.5 text-cyan-400" />
            SUPABASE PERSISTENCE
          </span>
          <span className="text-white/20 hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5 text-emerald-400">
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
            CLOUD RUN ACTIVE
          </span>
        </div>
      </div>
    </motion.footer>
  );
};

