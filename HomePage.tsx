import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Shield, BarChart3, Database, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { ROUTES } from '../config/routes';
import { MagneticButton } from '../components/common/MagneticButton';

export const HomePage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12 text-center relative z-10">
      <div className="max-w-3xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono font-bold uppercase tracking-widest rounded-full shadow-[0_0_15px_rgba(168,85,247,0.3)]"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          PRO-GRADE VENTURE INTELLIGENCE ENGINE
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-950 via-purple-900 to-indigo-900 dark:from-white dark:via-purple-200 dark:to-indigo-400 tracking-tight leading-tight uppercase font-sans drop-shadow-sm dark:drop-shadow-none"
        >
          INSTITUTIONAL STARTUP IDEA VALIDATION
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm md:text-base text-slate-300 font-sans font-normal leading-relaxed max-w-2xl mx-auto"
        >
          De-risk early-stage ventures with automated market sizing (TAM/SAM/SOM), competitor heatmaps, SWOT matrices, unit economic architectures, and strategic decision scores powered by <span className="text-purple-300 font-mono font-bold">Gemini 3.6 Flash</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <Link to={ROUTES.DASHBOARD}>
            <MagneticButton className="px-8 py-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-mono font-bold text-xs uppercase tracking-wider rounded-2xl shadow-[0_0_25px_rgba(168,85,247,0.4)] flex items-center gap-2 border border-white/20 transition-all cursor-pointer group">
              <span>Explore Validation Suite</span>
              <ArrowRight className="w-4 h-4 text-cyan-300 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>
          </Link>
          <Link to={ROUTES.ARCHITECTURE}>
            <MagneticButton className="px-6 py-4 bg-slate-900/60 hover:bg-slate-800 border border-white/10 hover:border-purple-500/40 text-slate-200 font-mono font-bold text-xs uppercase tracking-wider rounded-2xl flex items-center gap-2 transition-all cursor-pointer">
              <Cpu className="w-4 h-4 text-purple-400" />
              <span>System Specifications</span>
            </MagneticButton>
          </Link>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 text-left"
        >
          <motion.div whileHover={{ y: -4 }} className="glass-panel-interactive p-5 rounded-2xl border border-white/10 hover:border-purple-500/40 transition-colors shadow-lg hover:shadow-[0_15px_30px_-10px_rgba(168,85,247,0.2)]">
            <BarChart3 className="w-5 h-5 text-purple-400 mb-3" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-1.5">Market Analysis</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">Instant TAM/SAM/SOM breakdown with confidence scoring rationale.</p>
          </motion.div>

          <motion.div whileHover={{ y: -4 }} className="glass-panel-interactive p-5 rounded-2xl border border-white/10 hover:border-emerald-500/40 transition-colors shadow-lg hover:shadow-[0_15px_30px_-10px_rgba(16,185,129,0.2)]">
            <Shield className="w-5 h-5 text-emerald-400 mb-3" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-1.5">SWOT & Risk Matrix</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">Structured severity rating and concrete mitigation protocols.</p>
          </motion.div>

          <motion.div whileHover={{ y: -4 }} className="glass-panel-interactive p-5 rounded-2xl border border-white/10 hover:border-cyan-500/40 transition-colors shadow-lg hover:shadow-[0_15px_30px_-10px_rgba(6,182,212,0.2)]">
            <Database className="w-5 h-5 text-cyan-400 mb-3" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-1.5">Supabase Persistence</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">Relational PostgreSQL history archive with local session fallback.</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
