import React from 'react';
import { Target, Zap, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ExecutiveSummaryCardProps {
  executiveSummary: string;
  problemStatement: string;
  solution: string;
}

export const ExecutiveSummaryCard: React.FC<ExecutiveSummaryCardProps> = ({
  executiveSummary,
  problemStatement,
  solution,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, borderColor: 'rgba(168, 85, 247, 0.4)' }}
      transition={{ duration: 0.3 }}
      className="glass-panel-interactive rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between h-full border border-white/10 shadow-2xl transition-shadow duration-300 hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.2)]"
    >
      {/* Top glowing gradient border accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400" />

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            Executive Synthesis
          </h2>
          <span className="text-[10px] font-mono font-bold text-purple-300 bg-purple-950/80 px-2.5 py-1 border border-purple-500/30 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.2)]">
            SYNTHESIS READY
          </span>
        </div>

        <p className="text-base md:text-lg leading-relaxed text-slate-100 font-sans font-normal tracking-tight">
          {executiveSummary}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          whileHover={{ x: 2 }}
          className="bg-slate-950/60 p-4 border border-rose-500/20 rounded-xl relative overflow-hidden group hover:border-rose-500/40 transition-colors"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-rose-500" />
          <span className="text-[10px] font-mono font-bold text-rose-400 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-rose-400" /> Problem Core
          </span>
          <p className="text-xs text-slate-300 font-sans leading-relaxed">
            {problemStatement}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ x: 2 }}
          className="bg-purple-950/30 p-4 border border-purple-500/30 rounded-xl relative overflow-hidden group hover:border-purple-500/50 transition-colors"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-purple-500" />
          <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-cyan-400" /> Solution Advantage
          </span>
          <p className="text-xs text-slate-200 font-sans leading-relaxed">
            {solution}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};
