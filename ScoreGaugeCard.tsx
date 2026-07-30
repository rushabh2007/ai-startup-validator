import React, { useEffect, useState } from 'react';
import { ScoreBreakdown } from '../types';
import { motion } from 'motion/react';

interface ScoreGaugeCardProps {
  score: number;
  breakdown: ScoreBreakdown;
  verdict: string;
}

export const ScoreGaugeCard: React.FC<ScoreGaugeCardProps> = ({
  score = 84,
  breakdown,
}) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000; // ms
    const step = 16; // ~60fps
    const increment = (score / duration) * step;

    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(start));
      }
    }, step);

    return () => clearInterval(timer);
  }, [score]);

  // SVG Circle calculations
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const getScoreGradient = (val: number) => {
    if (val >= 80) return "url(#purpleCyanGradient)";
    if (val >= 65) return "url(#emeraldGradient)";
    return "url(#amberRoseGradient)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, borderColor: 'rgba(168, 85, 247, 0.4)' }}
      transition={{ duration: 0.3 }}
      className="glass-panel-interactive rounded-2xl p-6 flex flex-col items-center justify-between h-full border border-white/10 shadow-2xl relative overflow-hidden transition-shadow duration-300 hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.2)]"
    >
      <div className="w-full flex items-center justify-between mb-2">
        <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          STARTUP INDEX
        </h2>
        <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
          INDEX 0-100
        </span>
      </div>

      <div className="relative flex items-center justify-center my-3 group">
        {/* Glow backdrop ring */}
        <div className="absolute w-28 h-28 rounded-full bg-purple-500/10 blur-xl group-hover:bg-purple-500/25 transition-all duration-500" />

        <svg className="w-36 h-36 transform -rotate-90">
          <defs>
            <linearGradient id="purpleCyanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id="emeraldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <linearGradient id="amberRoseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#f43f5e" />
            </linearGradient>
          </defs>

          {/* Background circle */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="var(--border)"
            strokeWidth="10"
            fill="transparent"
          />

          {/* Progress circle */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke={getScoreGradient(score)}
            strokeWidth="10"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-700 ease-out drop-shadow-[0_0_12px_rgba(168,85,247,0.5)]"
            strokeLinecap="round"
          />
        </svg>

        <div className="absolute text-center flex flex-col items-center">
          <span className="text-4xl font-black text-white tracking-tighter font-sans">
            {animatedScore}
            <span className="text-xs font-mono font-bold text-slate-400">/100</span>
          </span>
          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-cyan-400 mt-0.5 bg-cyan-950/80 px-2 py-0.5 rounded-full border border-cyan-500/30">
            {score >= 80 ? 'HIGH POTENTIAL' : score >= 65 ? 'VIABLE MVP' : 'RISK DETECTED'}
          </span>
        </div>
      </div>

      {/* Breakdown Criteria Pills */}
      <div className="w-full grid grid-cols-2 gap-2 mt-2 pt-3 border-t border-white/10 text-[10px] font-mono">
        <motion.div whileHover={{ scale: 1.02 }} className="flex justify-between items-center bg-slate-950/60 p-2 rounded-xl border border-white/5 hover:border-purple-500/30 transition-colors">
          <span className="text-slate-400">Timing</span>
          <span className="font-bold text-purple-300">{breakdown?.marketTiming || 88}%</span>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} className="flex justify-between items-center bg-slate-950/60 p-2 rounded-xl border border-white/5 hover:border-indigo-500/30 transition-colors">
          <span className="text-slate-400">Feasibility</span>
          <span className="font-bold text-indigo-300">{breakdown?.executionFeasibility || 82}%</span>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} className="flex justify-between items-center bg-slate-950/60 p-2 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-colors">
          <span className="text-slate-400">Moat</span>
          <span className="font-bold text-cyan-300">{breakdown?.defensibility || 79}%</span>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} className="flex justify-between items-center bg-slate-950/60 p-2 rounded-xl border border-white/5 hover:border-emerald-500/30 transition-colors">
          <span className="text-slate-400">Economics</span>
          <span className="font-bold text-emerald-300">{breakdown?.financialViability || 85}%</span>
        </motion.div>
      </div>
    </motion.div>
  );
};
