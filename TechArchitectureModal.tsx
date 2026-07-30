import React, { useState } from 'react';
import { SYSTEM_ARCHITECTURE_SPEC } from '../data/techSpecsData';
import { Cpu, Database, Key, Bot, Route, Layers, CheckCircle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const TechArchitectureView: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'architecture' | 'database' | 'auth' | 'ai' | 'roadmap'>('architecture');

  const spec = SYSTEM_ARCHITECTURE_SPEC;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-panel-interactive rounded-2xl p-6 border border-white/10 shadow-2xl"
    >
      <div className="pb-4 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-purple-400" />
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-white">
              System Architecture & Production Specifications
            </h2>
          </div>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Production Blueprint: Supabase + PostgreSQL + Gemini 3.6 Flash + Express + Cloud Run
          </p>
        </div>

        <span className="px-3 py-1 bg-purple-950/80 border border-purple-500/30 text-purple-300 text-[10px] font-mono font-bold uppercase rounded-full shadow-[0_0_10px_rgba(168,85,247,0.3)]">
          STATUS: PRODUCTION READY
        </span>
      </div>

      {/* Navigation Pills */}
      <div className="flex items-center gap-2 border-b border-white/10 py-3 my-2 overflow-x-auto scrollbar-none font-mono">
        <button
          onClick={() => setActiveSection('architecture')}
          className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all ${
            activeSection === 'architecture'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-purple-400" /> Software & Folder
        </button>

        <button
          onClick={() => setActiveSection('database')}
          className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all ${
            activeSection === 'database'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Database className="w-3.5 h-3.5 text-indigo-400" /> Database Tables
        </button>

        <button
          onClick={() => setActiveSection('auth')}
          className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all ${
            activeSection === 'auth'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Key className="w-3.5 h-3.5 text-emerald-400" /> Auth & Security Flow
        </button>

        <button
          onClick={() => setActiveSection('ai')}
          className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all ${
            activeSection === 'ai'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Bot className="w-3.5 h-3.5 text-cyan-400" /> Gemini AI Pipeline
        </button>

        <button
          onClick={() => setActiveSection('roadmap')}
          className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all ${
            activeSection === 'roadmap'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Route className="w-3.5 h-3.5 text-amber-400" /> Development Roadmap
        </button>
      </div>

      <div className="pt-4">
        <AnimatePresence mode="wait">
          {/* Architecture & Folder */}
          {activeSection === 'architecture' && (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="bg-slate-950/70 p-5 rounded-2xl border border-white/10">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Software Architecture Overview
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed font-sans whitespace-pre-line">
                  {spec.softwareArchitecture}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Production Directory & Folder Structure
                </h3>
                <pre className="p-4 bg-slate-950 text-purple-300 font-mono text-[11px] leading-relaxed overflow-x-auto rounded-2xl border border-white/10 shadow-inner">
                  {spec.folderStructure}
                </pre>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950/60 rounded-2xl border border-white/10">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Application Pages
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300 font-sans">
                    {spec.pages.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full flex-shrink-0 mt-1.5" />
                        <span className="leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-slate-950/60 rounded-2xl border border-white/10">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Recommended Production Stack
                  </h4>
                  <div className="space-y-2">
                    {spec.recommendedLibraries.map((lib, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 p-2.5 bg-slate-900/60 rounded-xl border border-white/5 text-xs hover:border-purple-500/30 transition-colors"
                      >
                        <span className="font-mono font-bold text-cyan-300 flex-shrink-0">{lib.name}</span>
                        <span className="text-slate-300 font-sans text-[11px] leading-relaxed sm:text-right">{lib.purpose}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Database Tables */}
          {activeSection === 'database' && (
            <motion.div
              key="database"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 font-mono"
            >
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                PostgreSQL Relational Schema (Supabase)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {spec.databaseTables.map((tbl, idx) => (
                  <motion.div key={idx} whileHover={{ y: -3 }} className="p-4 bg-slate-950/70 rounded-2xl border border-white/10 hover:border-purple-500/40 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-purple-300 uppercase">
                        TABLE: {tbl.tableName}
                      </span>
                      <span className="text-[10px] bg-purple-950 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30">
                        Postgres
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-sans mb-3">{tbl.description}</p>
                    <div className="bg-slate-900/80 p-3 rounded-xl border border-white/5">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Columns:</span>
                      <ul className="space-y-1 text-[10px] text-cyan-300">
                        {tbl.columns.map((col, cIdx) => (
                          <li key={cIdx} className="truncate">• {col}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Auth Flow */}
          {activeSection === 'auth' && (
            <motion.div
              key="auth"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                Authentication & Row Level Security (RLS) Protocol
              </h3>
              <div className="space-y-2">
                {spec.authFlow.map((step, idx) => (
                  <motion.div key={idx} whileHover={{ x: 3 }} className="p-3.5 bg-slate-950/70 rounded-xl border border-white/10 hover:border-emerald-500/40 text-xs text-slate-200 font-sans flex items-center gap-3 transition-colors">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>{step}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* AI Flow */}
          {activeSection === 'ai' && (
            <motion.div
              key="ai"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                Gemini 3.6 Flash Validation Pipeline
              </h3>
              <div className="space-y-2">
                {spec.aiFlow.map((step, idx) => (
                  <motion.div key={idx} whileHover={{ x: 3 }} className="p-3.5 bg-purple-950/30 rounded-xl border border-purple-500/30 hover:border-purple-500/60 text-xs text-slate-200 font-sans flex items-center gap-3 transition-colors">
                    <Bot className="w-4 h-4 text-purple-400 flex-shrink-0" />
                    <span>{step}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Roadmap */}
          {activeSection === 'roadmap' && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                Production Execution Roadmap
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {spec.roadmap.map((phase, idx) => (
                  <motion.div key={idx} whileHover={{ y: -3 }} className="p-5 bg-slate-950/70 rounded-2xl border border-white/10 hover:border-purple-500/40 transition-all">
                    <div className="flex items-center justify-between mb-2 font-mono">
                      <span className="px-2.5 py-0.5 bg-purple-600 text-white font-bold text-[10px] rounded uppercase">
                        {phase.phase}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold">{phase.duration}</span>
                    </div>
                    <h4 className="text-xs font-mono font-bold text-white mb-3">{phase.title}</h4>
                    <ul className="space-y-2 text-xs text-slate-300 font-sans">
                      {phase.milestones.map((m, mIdx) => (
                        <li key={mIdx} className="flex items-start gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
