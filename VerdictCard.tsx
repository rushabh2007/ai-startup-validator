import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface VerdictCardProps {
  verdict: string;
  recommendation: string;
}

export const VerdictCard: React.FC<VerdictCardProps> = ({
  verdict,
  recommendation,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, borderColor: 'rgba(168, 85, 247, 0.6)' }}
      transition={{ duration: 0.3, delay: 0.4 }}
      className="glass-panel-interactive rounded-2xl p-6 flex flex-col justify-between border border-purple-500/40 shadow-2xl relative overflow-hidden h-full bg-gradient-to-br from-purple-950/70 via-indigo-950/70 to-slate-900/90 shadow-[0_0_25px_rgba(168,85,247,0.2)] transition-shadow duration-300 hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.3)]"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between mb-3 relative z-10">
        <h2 className="text-xs font-mono font-bold text-purple-300 uppercase tracking-widest flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          DECISION VERDICT
        </h2>
        <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-300 bg-emerald-950/80 px-2.5 py-1 border border-emerald-500/30 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          APPROVED
        </span>
      </div>

      <div className="relative z-10">
        <p className="text-lg md:text-xl font-bold leading-snug tracking-tight text-white mb-2 font-sans">
          {verdict || "High Potential. Proceed to MVP development."}
        </p>
        <p className="text-xs text-slate-300 leading-relaxed font-sans line-clamp-3">
          {recommendation || "Focus engineering on localized densification before broader launch."}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-purple-500/20 flex items-center justify-between text-[11px] font-mono text-purple-300 relative z-10">
        <span>Strategic Directive</span>
        <ArrowRight className="w-4 h-4 text-cyan-400 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </motion.div>
  );
};
