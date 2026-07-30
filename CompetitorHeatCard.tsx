import React from 'react';
import { CompetitorAnalysisData } from '../types';
import { motion } from 'motion/react';
import { Flame, Swords } from 'lucide-react';

interface CompetitorHeatCardProps {
  competitorData: CompetitorAnalysisData;
}

export const CompetitorHeatCard: React.FC<CompetitorHeatCardProps> = ({
  competitorData,
}) => {
  const defaultBars = [
    { label: "Incumbent", heightPercent: 50 },
    { label: "Rival B", heightPercent: 75 },
    { label: "Our Startup", heightPercent: 35, isFocus: true },
    { label: "Giant C", heightPercent: 95 },
    { label: "Emerging", heightPercent: 65 },
  ];

  const bars = competitorData?.barData || defaultBars;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, borderColor: 'rgba(168, 85, 247, 0.4)' }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="glass-panel-interactive rounded-2xl p-6 flex flex-col justify-between border border-white/10 shadow-2xl relative overflow-hidden h-full transition-shadow duration-300 hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.2)]"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          <Swords className="w-3.5 h-3.5 text-purple-400" />
          COMPETITOR LANDSCAPE
        </h2>
        <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-950/80 px-2.5 py-1 border border-amber-500/30 rounded-full flex items-center gap-1">
          <Flame className="w-3 h-3 text-amber-400" />
          HEAT: {competitorData?.competitorHeat || 72}/100
        </span>
      </div>

      <div className="flex items-end gap-2 h-24 my-2 pt-2 border-b border-white/10">
        {bars.map((bar, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer">
            {/* Tooltip on hover */}
            <div className="absolute -top-7 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none bg-slate-900 border border-purple-500/40 text-[9px] font-mono text-purple-300 px-1.5 py-0.5 rounded shadow-lg z-20 whitespace-nowrap">
              {bar.heightPercent}% Threat
            </div>

            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${Math.max(bar.heightPercent, 18)}%` }}
              transition={{ duration: 0.6, delay: 0.1 * idx, ease: 'easeOut' }}
              whileHover={{ scaleY: 1.05 }}
              className={`w-full rounded-t-lg transition-all duration-300 ${
                bar.isFocus
                  ? 'bg-gradient-to-t from-purple-600 via-indigo-500 to-cyan-400 shadow-[0_0_15px_rgba(168,85,247,0.6)]'
                  : 'bg-slate-800/80 group-hover:bg-slate-700/90'
              }`}
            />
            <span className={`text-[9px] font-mono mt-1.5 truncate max-w-full ${bar.isFocus ? 'text-cyan-300 font-bold' : 'text-slate-400'}`}>
              {bar.label.substring(0, 8)}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-300 font-sans line-clamp-2 mt-2 leading-relaxed">
        <strong className="text-purple-300 font-bold font-mono">WHITE SPACE GAP:</strong> {competitorData?.marketGap || 'Absence of automated, low-overhead integrated solutions.'}
      </p>
    </motion.div>
  );
};
