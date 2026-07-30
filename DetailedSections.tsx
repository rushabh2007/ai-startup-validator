import React, { useState } from 'react';
import { ValidationReport } from '../types';
import { Users, DollarSign, Megaphone, ShieldAlert, Swords, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DetailedSectionsProps {
  report: ValidationReport;
}

export const DetailedSections: React.FC<DetailedSectionsProps> = ({ report }) => {
  const [activeSubTab, setActiveSubTab] = useState<'persona' | 'competitors' | 'revenue' | 'marketing' | 'risks'>('persona');

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="glass-panel-interactive rounded-2xl p-6 border border-white/10 shadow-2xl mt-6 relative"
    >
      {/* Sub-Tab Navigation Bar */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-4 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveSubTab('persona')}
          className={`relative flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'persona'
              ? 'text-white bg-gradient-to-r from-purple-600/80 to-indigo-600/80 shadow-[0_0_15px_rgba(168,85,247,0.3)] border border-white/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Users className="w-3.5 h-3.5 text-purple-400" />
          Target Persona & ICP
        </button>

        <button
          onClick={() => setActiveSubTab('competitors')}
          className={`relative flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'competitors'
              ? 'text-white bg-gradient-to-r from-purple-600/80 to-indigo-600/80 shadow-[0_0_15px_rgba(168,85,247,0.3)] border border-white/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Swords className="w-3.5 h-3.5 text-indigo-400" />
          Competitor Analysis
        </button>

        <button
          onClick={() => setActiveSubTab('revenue')}
          className={`relative flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'revenue'
              ? 'text-white bg-gradient-to-r from-purple-600/80 to-indigo-600/80 shadow-[0_0_15px_rgba(168,85,247,0.3)] border border-white/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
          Revenue & Pricing
        </button>

        <button
          onClick={() => setActiveSubTab('marketing')}
          className={`relative flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'marketing'
              ? 'text-white bg-gradient-to-r from-purple-600/80 to-indigo-600/80 shadow-[0_0_15px_rgba(168,85,247,0.3)] border border-white/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Megaphone className="w-3.5 h-3.5 text-cyan-400" />
          GTM & Marketing
        </button>

        <button
          onClick={() => setActiveSubTab('risks')}
          className={`relative flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'risks'
              ? 'text-white bg-gradient-to-r from-purple-600/80 to-indigo-600/80 shadow-[0_0_15px_rgba(168,85,247,0.3)] border border-white/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
          Risk Matrix
        </button>
      </div>

      {/* Tab Contents with Framer Motion AnimatePresence */}
      <div className="pt-6">
        <AnimatePresence mode="wait">
          {activeSubTab === 'persona' && (
            <motion.div
              key="persona"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-950/70 p-5 rounded-2xl border border-white/10 shadow-inner">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    Audience Overview
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed font-sans">
                    {report.targetAudience?.summary}
                  </p>
                </div>

                <div className="bg-purple-950/30 p-5 rounded-2xl border border-purple-500/30 shadow-inner">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300 mb-2.5">
                    Ideal Customer Persona (ICP)
                  </h4>
                  <p className="text-sm text-slate-100 leading-relaxed font-sans">
                    {report.targetAudience?.idealCustomerPersona}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Core Friction & Pain Points
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {report.targetAudience?.keyPainPoints?.map((pain, idx) => (
                    <div key={idx} className="p-4 bg-slate-950/60 rounded-xl border border-white/5 hover:border-rose-500/30 transition-colors flex items-start gap-3">
                      <span className="w-6 h-6 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 font-mono font-bold text-xs flex items-center justify-center flex-shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-xs text-slate-300 font-sans leading-relaxed">
                        {pain}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeSubTab === 'competitors' && (
            <motion.div
              key="competitors"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/60">
                <table className="w-full text-left text-xs font-sans">
                  <thead className="bg-slate-900/80 border-b border-white/10 text-slate-400 font-mono font-bold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="p-3.5">Competitor</th>
                      <th className="p-3.5">Market Share</th>
                      <th className="p-3.5">Key Strength</th>
                      <th className="p-3.5">Key Weakness</th>
                      <th className="p-3.5 text-center">Threat Rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-slate-200">
                    {report.competitorAnalysis?.keyCompetitors?.map((comp, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition-colors">
                        <td className="p-3.5 font-bold text-white font-mono">{comp.name}</td>
                        <td className="p-3.5 font-mono text-purple-300">{comp.marketShare}</td>
                        <td className="p-3.5 text-emerald-300">{comp.strength}</td>
                        <td className="p-3.5 text-slate-400">{comp.weakness}</td>
                        <td className="p-3.5 text-center">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${
                            comp.threatLevel >= 8
                              ? 'bg-rose-950/80 text-rose-300 border border-rose-500/30'
                              : comp.threatLevel >= 5
                              ? 'bg-amber-950/80 text-amber-300 border border-amber-500/30'
                              : 'bg-slate-800 text-slate-300'
                          }`}>
                            {comp.threatLevel}/10
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 to-indigo-950/40 border border-purple-500/30">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
                  Market Gap & Defensive Moat
                </h4>
                <p className="text-xs text-slate-200 font-sans leading-relaxed">
                  {report.competitorAnalysis?.marketGap}
                </p>
              </div>
            </motion.div>
          )}

          {activeSubTab === 'revenue' && (
            <motion.div
              key="revenue"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-purple-950/60 to-slate-900 border border-indigo-500/30">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-300 mb-1">
                  Monetization Model
                </h4>
                <p className="text-sm font-medium text-slate-100 font-sans">
                  {report.revenueModel?.monetizationStrategy}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {report.revenueModel?.pricingTiers?.map((tier, idx) => (
                  <div
                    key={idx}
                    className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${
                      idx === 1
                        ? 'border-purple-500/60 bg-gradient-to-b from-purple-950/50 to-indigo-950/30 shadow-[0_0_20px_rgba(168,85,247,0.25)] relative'
                        : 'border-white/10 bg-slate-950/50'
                    }`}
                  >
                    {idx === 1 && (
                      <span className="absolute -top-3 right-4 bg-purple-600 text-white text-[9px] font-mono font-bold uppercase px-2.5 py-0.5 tracking-wider rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                        RECOMMENDED TIER
                      </span>
                    )}
                    <div>
                      <h5 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">{tier.name}</h5>
                      <div className="text-2xl font-black text-white mt-2 mb-4 font-sans">{tier.price}</div>
                      <ul className="space-y-2.5 text-xs text-slate-300 font-sans">
                        {tier.features?.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 font-mono">
                <div className="p-3.5 bg-slate-950/60 rounded-xl border border-white/5 text-center">
                  <span className="text-[10px] text-slate-400 uppercase block">Est. CAC</span>
                  <span className="text-base font-bold text-slate-100">{report.revenueModel?.unitEconomics?.cacEstimate}</span>
                </div>
                <div className="p-3.5 bg-slate-950/60 rounded-xl border border-purple-500/20 text-center">
                  <span className="text-[10px] text-purple-400 uppercase block">Est. LTV</span>
                  <span className="text-base font-bold text-purple-300">{report.revenueModel?.unitEconomics?.ltvEstimate}</span>
                </div>
                <div className="p-3.5 bg-slate-950/60 rounded-xl border border-emerald-500/20 text-center">
                  <span className="text-[10px] text-emerald-400 uppercase block">Gross Margin</span>
                  <span className="text-base font-bold text-emerald-300">{report.revenueModel?.unitEconomics?.marginEstimate}</span>
                </div>
              </div>
            </motion.div>
          )}

          {activeSubTab === 'marketing' && (
            <motion.div
              key="marketing"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Core Distribution Channels
                  </h4>
                  <div className="space-y-2">
                    {report.marketingStrategy?.channels?.map((chan, idx) => (
                      <div key={idx} className="p-3.5 bg-slate-950/60 rounded-xl border border-white/5 text-xs text-slate-200 flex items-center gap-2.5">
                        <ArrowUpRight className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        {chan}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">
                    CAC Optimization Playbook
                  </h4>
                  <div className="p-4 bg-slate-950/60 rounded-xl border border-white/5 text-xs text-slate-300 leading-relaxed font-sans">
                    {report.marketingStrategy?.cacStrategy}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">
                  GTM Launch Roadmap
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {report.marketingStrategy?.launchPlan?.map((plan, idx) => (
                    <div key={idx} className="p-4 bg-gradient-to-br from-slate-900 to-slate-950 rounded-xl border border-purple-500/20 text-xs text-slate-200 flex items-start gap-3">
                      <span className="px-2 py-0.5 bg-purple-600 text-white text-[10px] font-mono font-bold rounded">
                        M{idx + 1}
                      </span>
                      <span className="font-sans leading-relaxed">{plan}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeSubTab === 'risks' && (
            <motion.div
              key="risks"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/60">
                <table className="w-full text-left text-xs font-sans">
                  <thead className="bg-slate-900/80 border-b border-white/10 text-slate-400 font-mono font-bold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="p-3.5">Identified Risk Factor</th>
                      <th className="p-3.5">Severity</th>
                      <th className="p-3.5">Mitigation Protocol</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-slate-200">
                    {report.riskAnalysis?.map((risk, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition-colors">
                        <td className="p-3.5 font-bold text-white font-mono">{risk.risk}</td>
                        <td className="p-3.5">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
                            risk.severity === 'High'
                              ? 'bg-rose-950/80 text-rose-300 border border-rose-500/30'
                              : risk.severity === 'Medium'
                              ? 'bg-amber-950/80 text-amber-300 border border-amber-500/30'
                              : 'bg-slate-800 text-slate-300'
                          }`}>
                            {risk.severity}
                          </span>
                        </td>
                        <td className="p-3.5 text-slate-300">{risk.mitigation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
