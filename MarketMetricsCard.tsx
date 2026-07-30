import React from 'react';
import { MarketSizeData } from '../types';
import { motion } from 'motion/react';
import { DollarSign, TrendingUp } from 'lucide-react';

interface MarketMetricsCardProps {
  marketSize: MarketSizeData;
}

export const MarketMetricsCard: React.FC<MarketMetricsCardProps> = ({
  marketSize,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, borderColor: 'rgba(168, 85, 247, 0.4)' }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="glass-panel-interactive rounded-2xl p-6 flex flex-col justify-between border border-white/10 shadow-2xl relative overflow-hidden h-full transition-shadow duration-300 hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.2)]"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
            MARKET POTENTIAL (TAM)
          </h2>
          <span className="text-[10px] font-mono font-bold text-emerald-300 bg-emerald-950/80 px-2.5 py-1 border border-emerald-500/30 rounded-full flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-emerald-400" />
            {marketSize?.growthRate || '+12% YOY'}
          </span>
        </div>

        <div className="mt-2">
          <div className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-purple-300 font-sans">
            {marketSize?.tam || '$2.4B'}
          </div>
          <p className="text-xs text-slate-400 font-sans mt-1.5 line-clamp-2 leading-relaxed">
            {marketSize?.rationale || 'Derived from global sector infrastructure spend.'}
          </p>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-xs font-mono">
        <motion.div whileHover={{ scale: 1.02 }} className="bg-slate-950/60 p-2.5 rounded-xl border border-white/5 hover:border-purple-500/30 transition-colors">
          <span className="text-[10px] text-slate-400 block uppercase">SAM (Serviceable)</span>
          <span className="text-base font-black text-slate-100">{marketSize?.sam || '$600M'}</span>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} className="bg-slate-950/60 p-2.5 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-colors">
          <span className="text-[10px] text-purple-400 block uppercase">SOM (Obtainable)</span>
          <span className="text-base font-black text-cyan-300">{marketSize?.som || '$72M'}</span>
        </motion.div>
      </div>
    </motion.div>
  );
};
