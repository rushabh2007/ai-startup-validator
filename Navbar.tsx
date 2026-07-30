import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Sparkles, Archive, Cpu, Plus, Search, Bell, User, X, CheckCircle2, Clock, ArrowRight, FileText, CornerDownLeft, Shield, Zap, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MagneticButton } from './common/MagneticButton';
import { ThemeToggle } from './common/ThemeToggle';
import { ValidationHistoryItem } from '../types';

interface NavbarProps {
  activeTab: 'dashboard' | 'archive' | 'architecture';
  setActiveTab: (tab: 'dashboard' | 'archive' | 'architecture') => void;
  onOpenNewModal: () => void;
  savedCount: number;
  history?: ValidationHistoryItem[];
  onSelectReport?: (item: ValidationHistoryItem) => void;
}

// Helper component for highlighting matching search query keywords
const HighlightText: React.FC<{ text: string; query: string }> = ({ text, query }) => {
  const q = query.trim();
  if (!q || !text) return <>{text}</>;

  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark
            key={i}
            className="bg-purple-500/40 text-purple-100 font-bold px-1 rounded border border-purple-400/50 shadow-sm"
          >
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
};

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenNewModal,
  savedCount,
  history = [],
  onSelectReport,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(2);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'FinTech Payments',
    'IoT Logistics',
    'HealthTech AI',
    'SaaS',
  ]);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close popovers on click outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim());
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K & Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  // Perform search across reports
  const searchResults = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    if (!q) return [];

    return history
      .map((item) => {
        let matches = false;
        let matchContext = '';

        // Match Title / Idea
        if (item.idea.toLowerCase().includes(q)) {
          matches = true;
          matchContext = `Startup Concept: ${item.idea}`;
        }
        // Match Industry
        else if (item.industry.toLowerCase().includes(q)) {
          matches = true;
          matchContext = `Industry Vertical: ${item.industry}`;
        }
        // Match Verdict
        else if (item.verdict?.toLowerCase().includes(q)) {
          matches = true;
          matchContext = `Verdict: ${item.verdict}`;
        }
        // Match Report Content
        else if (item.report) {
          const r = item.report;
          if (r.executiveSummary?.toLowerCase().includes(q)) {
            matches = true;
            matchContext = extractSnippet(r.executiveSummary, q);
          } else if (r.problemStatement?.toLowerCase().includes(q)) {
            matches = true;
            matchContext = `Problem: ${extractSnippet(r.problemStatement, q)}`;
          } else if (r.solution?.toLowerCase().includes(q)) {
            matches = true;
            matchContext = `Solution: ${extractSnippet(r.solution, q)}`;
          } else if (r.targetAudience?.summary?.toLowerCase().includes(q)) {
            matches = true;
            matchContext = `Audience: ${extractSnippet(r.targetAudience.summary, q)}`;
          } else if (r.marketSize?.rationale?.toLowerCase().includes(q)) {
            matches = true;
            matchContext = `Market TAM: ${extractSnippet(r.marketSize.rationale, q)}`;
          } else {
            // Check SWOT items
            const allSwot = [
              ...(r.swotAnalysis?.strengths || []),
              ...(r.swotAnalysis?.weaknesses || []),
              ...(r.swotAnalysis?.opportunities || []),
              ...(r.swotAnalysis?.threats || []),
            ];
            const swotMatch = allSwot.find((s) => s.toLowerCase().includes(q));
            if (swotMatch) {
              matches = true;
              matchContext = `SWOT Analysis: ${extractSnippet(swotMatch, q)}`;
            } else {
              // Check Competitors
              const compMatch = r.competitorAnalysis?.keyCompetitors?.find(
                (c) =>
                  c.name.toLowerCase().includes(q) ||
                  c.strength.toLowerCase().includes(q) ||
                  c.weakness.toLowerCase().includes(q)
              );
              if (compMatch) {
                matches = true;
                matchContext = `Competitor (${compMatch.name}): ${compMatch.strength}`;
              }
            }
          }
        }

        return { item, matches, matchContext };
      })
      .filter((r) => r.matches);
  }, [debouncedQuery, history]);

  function extractSnippet(text: string, query: string, maxLen = 110): string {
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return text.slice(0, maxLen);
    const start = Math.max(0, idx - 20);
    const end = Math.min(text.length, idx + query.length + 65);
    let snippet = text.slice(start, end);
    if (start > 0) snippet = '...' + snippet;
    if (end < text.length) snippet = snippet + '...';
    return snippet;
  }

  const handleSelectResult = (item: ValidationHistoryItem, queryToSave?: string) => {
    if (queryToSave && queryToSave.trim()) {
      const term = queryToSave.trim();
      setRecentSearches((prev) => Array.from(new Set([term, ...prev])).slice(0, 5));
    }
    if (onSelectReport) {
      onSelectReport(item);
    }
    setIsSearchOpen(false);
  };

  const notifications = [
    { id: '1', title: 'Gemini 3.6 Flash Engine Ready', time: 'Just now', desc: 'Neural synthesis pipeline updated with latest benchmarks.' },
    { id: '2', title: 'Market Sizing Model Calibrated', time: '12m ago', desc: 'TAM/SAM/SOM automated extrapolation now active.' },
  ];

  return (
    <>
      <header className="h-16 bg-slate-950/80 backdrop-blur-2xl border-b border-white/10 flex items-center justify-between px-3 sm:px-8 flex-shrink-0 z-30 sticky top-0 shadow-xl shadow-black/40">
        <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => setActiveTab('dashboard')}>
          <motion.div
            whileHover={{ scale: 1.05, rotate: 3 }}
            className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 rounded-xl flex items-center justify-center text-white font-black text-lg sm:text-xl shadow-[0_0_20px_rgba(168,85,247,0.5)] group-hover:shadow-[0_0_30px_rgba(168,85,247,0.8)] transition-all duration-300"
          >
            V
          </motion.div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-sm sm:text-lg font-black tracking-tight text-white uppercase font-sans">
                AI STARTUP <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">VALIDATOR</span>
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[9px] font-mono font-bold bg-purple-950/80 text-purple-300 border border-purple-500/30 rounded-full uppercase tracking-widest shadow-[0_0_10px_rgba(168,85,247,0.2)]">
                PRO v3.0
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400 hidden sm:block">Institutional Venture Intelligence</span>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/90 border border-white/10 p-1 rounded-2xl shadow-inner">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition-all text-xs uppercase font-mono font-bold tracking-wider cursor-pointer ${
              activeTab === 'dashboard'
                ? 'text-white'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            {activeTab === 'dashboard' && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 bg-gradient-to-r from-purple-600/90 to-indigo-600/90 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] z-0"
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Dashboard</span>
            </span>
          </button>

          <button
            onClick={() => setActiveTab('archive')}
            className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition-all text-xs uppercase font-mono font-bold tracking-wider cursor-pointer ${
              activeTab === 'archive'
                ? 'text-white'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            {activeTab === 'archive' && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 bg-gradient-to-r from-purple-600/90 to-indigo-600/90 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] z-0"
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <Archive className="w-3.5 h-3.5 text-indigo-400" />
              <span>Archive</span>
              {savedCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 bg-purple-500/30 text-purple-200 border border-purple-500/40 text-[10px] font-mono rounded-full font-bold">
                  {savedCount}
                </span>
              )}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('architecture')}
            className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition-all text-xs uppercase font-mono font-bold tracking-wider cursor-pointer ${
              activeTab === 'architecture'
                ? 'text-white'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            {activeTab === 'architecture' && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 bg-gradient-to-r from-purple-600/90 to-indigo-600/90 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] z-0"
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>Architecture</span>
            </span>
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Theme Toggle Switcher */}
          <ThemeToggle />

          {/* Quick Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-slate-400 hover:text-white rounded-xl transition-all cursor-pointer flex items-center gap-2 text-xs font-mono"
            title="Search validation archives (Cmd+K)"
          >
            <Search className="w-4 h-4 text-purple-400" />
            <span className="hidden xl:inline text-slate-400 text-[11px]">Search...</span>
            <span className="hidden xl:inline px-1.5 py-0.2 bg-slate-950 border border-white/10 text-[9px] rounded text-slate-400">⌘K</span>
          </button>

          {/* Notifications Toggle */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => {
                setIsNotificationsOpen(!isNotificationsOpen);
                setUnreadNotifications(0);
              }}
              className="p-2 bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-slate-400 hover:text-white rounded-xl transition-all cursor-pointer relative"
            >
              <Bell className="w-4 h-4 text-slate-300" />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-purple-500 rounded-full animate-ping" />
              )}
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-purple-500 rounded-full border border-slate-950" />
              )}
            </button>

            {/* Notifications Dropdown */}
            <AnimatePresence>
              {isNotificationsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 bg-slate-950/95 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-2xl p-4 z-50 text-left font-sans"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">System Activity</span>
                    <span className="text-[10px] font-mono text-purple-400">Live Feeds</span>
                  </div>
                  <div className="space-y-2.5">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-2.5 bg-slate-900/60 rounded-xl border border-white/5 hover:border-purple-500/30 transition-colors">
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-200">
                          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3 text-emerald-400" /> {n.title}</span>
                          <span className="text-[9px] font-mono text-slate-400">{n.time}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{n.desc}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile Button */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="p-1.5 bg-slate-900/80 hover:bg-slate-800 border border-white/10 rounded-xl transition-all cursor-pointer flex items-center gap-2"
            >
              <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white text-[10px] font-bold font-mono">
                VC
              </div>
            </button>

            <AnimatePresence>
              {isProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 bg-slate-950/95 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-2xl p-3 z-50 text-left font-mono"
                >
                  <div className="p-2 border-b border-white/10 mb-2">
                    <p className="text-xs font-bold text-white">Venture Analyst</p>
                    <p className="text-[10px] text-purple-300">pro@venture.ai</p>
                  </div>
                  <div className="space-y-1 text-xs text-slate-300">
                    <div className="p-2 hover:bg-white/5 rounded-lg cursor-pointer transition-colors flex items-center justify-between">
                      <span>Tier</span>
                      <span className="text-[10px] bg-purple-950 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded">ENTERPRISE</span>
                    </div>
                    <div className="p-2 hover:bg-white/5 rounded-lg cursor-pointer transition-colors flex items-center justify-between">
                      <span>Rate Limit</span>
                      <span className="text-[10px] text-emerald-400">UNLIMITED</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CTA Validation Launch Button */}
          <MagneticButton
            onClick={onOpenNewModal}
            className="py-1.5 sm:py-2 px-3 sm:px-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-mono font-bold rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all uppercase tracking-wider text-xs border border-white/20 cursor-pointer flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Validation</span>
          </MagneticButton>
        </div>
      </header>

      {/* Mobile Bar Navigation Pills */}
      <div className="lg:hidden bg-slate-950/90 backdrop-blur-xl border-b border-white/10 px-4 py-2 flex items-center justify-center gap-2 z-20 font-mono text-xs">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex-1 py-1.5 px-3 rounded-xl flex items-center justify-center gap-1.5 font-bold cursor-pointer transition-all ${
            activeTab === 'dashboard'
              ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab('archive')}
          className={`flex-1 py-1.5 px-3 rounded-xl flex items-center justify-center gap-1.5 font-bold cursor-pointer transition-all ${
            activeTab === 'archive'
              ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Archive className="w-3.5 h-3.5" />
          <span>Archive</span>
          {savedCount > 0 && (
            <span className="px-1.5 py-0.2 bg-purple-950 text-purple-300 text-[10px] rounded-full">
              {savedCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('architecture')}
          className={`flex-1 py-1.5 px-3 rounded-xl flex items-center justify-center gap-1.5 font-bold cursor-pointer transition-all ${
            activeTab === 'architecture'
              ? 'bg-cyan-600 text-white shadow-[0_0_15px_rgba(8,145,178,0.4)]'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>Architecture</span>
        </button>
      </div>

      {/* Global Search Dialog Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsSearchOpen(false);
            }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-12 sm:pt-20 p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-950/95 border border-white/10 w-full max-w-2xl rounded-3xl shadow-[0_0_50px_rgba(168,85,247,0.3)] overflow-hidden flex flex-col my-auto sm:my-0"
            >
              {/* Header Input Row */}
              <div className="p-4 sm:p-5 border-b border-white/10 flex items-center gap-3 relative">
                <Search className="w-5 h-5 text-purple-400 flex-shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search startup concepts, market TAM, SWOT, competitors..."
                  className="flex-1 bg-transparent text-sm sm:text-base text-white placeholder-slate-500 outline-none font-sans pr-8"
                />
                
                {/* Clear Input (X) button */}
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setDebouncedQuery('');
                    }}
                    className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                    title="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1.5 bg-slate-900 border border-white/10 rounded-xl text-slate-400 hover:text-white cursor-pointer transition-colors"
                  title="Close (Esc)"
                >
                  <span className="text-[10px] font-mono font-bold px-1 hidden sm:inline">ESC</span>
                  <X className="w-4 h-4 sm:hidden" />
                </button>
              </div>

              {/* Body Content */}
              <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6 space-y-4">
                {/* Search Results Case */}
                {debouncedQuery ? (
                  searchResults.length > 0 ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between font-mono text-xs text-slate-400 pb-1">
                        <span className="uppercase tracking-wider text-[11px] font-bold text-purple-400">
                          {searchResults.length} {searchResults.length === 1 ? 'Report Match' : 'Report Matches'}
                        </span>
                        <span>Filtering across {history.length} records</span>
                      </div>

                      <div className="space-y-2.5">
                        {searchResults.map(({ item, matchContext }) => (
                          <motion.div
                            key={item.id}
                            whileHover={{ scale: 1.01, x: 2 }}
                            onClick={() => handleSelectResult(item, debouncedQuery)}
                            className="p-4 bg-slate-900/80 hover:bg-slate-900 border border-white/10 hover:border-purple-500/50 rounded-2xl cursor-pointer transition-all group shadow-md"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-purple-400 flex-shrink-0" />
                                <h4 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors font-sans leading-tight">
                                  <HighlightText text={item.idea} query={debouncedQuery} />
                                </h4>
                              </div>
                              <span className="px-2 py-0.5 bg-purple-950 text-purple-300 border border-purple-500/30 text-[10px] font-mono rounded-full flex-shrink-0 font-bold">
                                {item.score}/100
                              </span>
                            </div>

                            <div className="flex items-center gap-3 mt-2 text-xs font-mono text-slate-400">
                              <span className="text-purple-300 bg-purple-950/40 px-2 py-0.5 rounded border border-purple-500/20">
                                <HighlightText text={item.industry} query={debouncedQuery} />
                              </span>
                              <span>•</span>
                              <span className="text-slate-300">
                                <HighlightText text={item.verdict} query={debouncedQuery} />
                              </span>
                            </div>

                            {matchContext && (
                              <p className="text-xs text-slate-400 mt-2 font-sans bg-slate-950/60 p-2.5 rounded-xl border border-white/5 leading-relaxed">
                                <HighlightText text={matchContext} query={debouncedQuery} />
                              </p>
                            )}

                            <div className="flex items-center justify-end gap-1 text-[11px] font-mono text-purple-400 group-hover:text-purple-300 mt-2">
                              <span>Open Report</span>
                              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* No Results Found State */
                    <div className="text-center py-10 space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-slate-500 mx-auto">
                        <Search className="w-6 h-6 text-slate-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                          No Matching Reports Found
                        </h4>
                        <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto font-sans">
                          No validation archives matched &quot;<span className="text-purple-300 font-bold">{debouncedQuery}</span>&quot;. Try searching for industry keywords, SWOT traits, or market segments.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setDebouncedQuery('');
                        }}
                        className="px-4 py-2 bg-purple-900/40 hover:bg-purple-900/80 border border-purple-500/40 text-purple-200 text-xs font-mono font-bold rounded-xl cursor-pointer transition-colors"
                      >
                        Reset Search
                      </button>
                    </div>
                  )
                ) : (
                  /* Default Recent Searches & Quick Ideas */
                  <div className="space-y-5">
                    {recentSearches.length > 0 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 uppercase font-bold tracking-wider">
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-purple-400" />
                            Recent Searches
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 font-mono text-xs">
                          {recentSearches.map((term, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setSearchQuery(term);
                                setDebouncedQuery(term);
                              }}
                              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-purple-500/40 rounded-xl text-slate-300 hover:text-white cursor-pointer transition-all flex items-center gap-1.5"
                            >
                              <span>{term}</span>
                              <CornerDownLeft className="w-3 h-3 text-slate-500" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Quick Access to Recent Reports */}
                    {history.length > 0 && (
                      <div className="space-y-2 pt-2 border-t border-white/10">
                        <span className="text-[11px] font-mono text-slate-400 uppercase font-bold tracking-wider block">
                          Validation Archives ({history.length})
                        </span>
                        <div className="space-y-2">
                          {history.slice(0, 4).map((item) => (
                            <div
                              key={item.id}
                              onClick={() => handleSelectResult(item)}
                              className="p-3 bg-slate-900/60 hover:bg-slate-900 border border-white/5 hover:border-purple-500/30 rounded-xl cursor-pointer transition-all flex items-center justify-between group"
                            >
                              <div className="flex items-center gap-2.5">
                                <FileText className="w-4 h-4 text-purple-400 flex-shrink-0" />
                                <div>
                                  <p className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors">
                                    {item.idea}
                                  </p>
                                  <p className="text-[10px] font-mono text-slate-400">{item.industry}</p>
                                </div>
                              </div>
                              <span className="text-xs font-mono font-bold text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/20">
                                {item.score}/100
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
