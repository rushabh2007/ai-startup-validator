import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Home, ArrowLeft, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { MagneticButton } from '../components/common/MagneticButton';
import { ROUTES } from '../config/routes';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center min-h-[75vh] relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="p-8 sm:p-12 bg-slate-900/70 border border-white/10 backdrop-blur-2xl max-w-lg w-full rounded-3xl shadow-[0_0_50px_rgba(168,85,247,0.2)] space-y-6 relative overflow-hidden"
      >
        {/* Top Glow Accent Line */}
        <div className="absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

        <div className="relative inline-block">
          <motion.div
            animate={{ scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-7xl sm:text-8xl font-black font-mono tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-800 via-indigo-900 to-cyan-900 dark:from-purple-400 dark:via-indigo-300 dark:to-cyan-400 drop-shadow-md dark:drop-shadow-[0_0_35px_rgba(168,85,247,0.5)]"
          >
            404
          </motion.div>
          <span className="absolute -bottom-2 right-0 text-[10px] font-mono font-bold bg-purple-950 text-purple-300 border border-purple-500/40 px-2.5 py-0.5 rounded-full uppercase tracking-widest">
            VECTOR NULL
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight font-sans">
            VENTURE ROUTE UNMAPPED
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed max-w-md mx-auto">
            The target intelligence endpoint you requested is non-existent, archived, or undergoing neural model re-calibration.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to={ROUTES.DASHBOARD} className="w-full sm:w-auto">
            <MagneticButton className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-mono font-bold rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] uppercase tracking-wider text-xs flex items-center justify-center gap-2 border border-white/20">
              <Home className="w-4 h-4" />
              Return to Dashboard
            </MagneticButton>
          </Link>

          <Link to={ROUTES.ARCHIVE} className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-5 py-3 bg-slate-800/60 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white font-mono font-bold rounded-xl uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all cursor-pointer">
              <Search className="w-4 h-4 text-purple-400" />
              Browse Archives
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
