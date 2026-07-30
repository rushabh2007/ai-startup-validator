import React from 'react';
import { SwotData } from '../types';
import { motion } from 'motion/react';
import { ShieldCheck, AlertTriangle, TrendingUp, ShieldAlert } from 'lucide-react';

interface SwotGridProps {
  swot: SwotData;
}

export const SwotGrid: React.FC<SwotGridProps> = ({ swot }) => {
  return (
    <div className="col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Strengths */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="glass-panel-interactive rounded-2xl p-5 flex flex-col justify-between border border-emerald-500/30 relative overflow-hidden shadow-xl group hover:border-emerald-500/60 hover:shadow-[0_15px_30px_-10px_rgba(16,185,129,0.2)]"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-400" />
        <div>
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Strengths
            </h3>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
          <ul className="text-xs space-y-2.5 font-sans text-slate-200">
            {swot?.strengths?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 leading-relaxed">
                <span className="text-emerald-400 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Weaknesses */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="glass-panel-interactive rounded-2xl p-5 flex flex-col justify-between border border-amber-500/30 relative overflow-hidden shadow-xl group hover:border-amber-500/60 hover:shadow-[0_15px_30px_-10px_rgba(245,158,11,0.2)]"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-orange-400" />
        <div>
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Weaknesses
            </h3>
            <span className="w-2 h-2 rounded-full bg-amber-400" />
          </div>
          <ul className="text-xs space-y-2.5 font-sans text-slate-200">
            {swot?.weaknesses?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 leading-relaxed">
                <span className="text-amber-400 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Opportunities */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="glass-panel-interactive rounded-2xl p-5 flex flex-col justify-between border border-cyan-500/30 relative overflow-hidden shadow-xl group hover:border-cyan-500/60 hover:shadow-[0_15px_30px_-10px_rgba(6,182,212,0.2)]"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
        <div>
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              Opportunities
            </h3>
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
          </div>
          <ul className="text-xs space-y-2.5 font-sans text-slate-200">
            {swot?.opportunities?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 leading-relaxed">
                <span className="text-cyan-400 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Threats */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="glass-panel-interactive rounded-2xl p-5 flex flex-col justify-between border border-rose-500/30 relative overflow-hidden shadow-xl group hover:border-rose-500/60 hover:shadow-[0_15px_30px_-10px_rgba(244,63,94,0.2)]"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 to-pink-500" />
        <div>
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-xs font-mono font-bold text-rose-400 uppercase tracking-widest flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              Threats
            </h3>
            <span className="w-2 h-2 rounded-full bg-rose-500" />
          </div>
          <ul className="text-xs space-y-2.5 font-sans text-slate-200">
            {swot?.threats?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 leading-relaxed">
                <span className="text-rose-400 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
};
