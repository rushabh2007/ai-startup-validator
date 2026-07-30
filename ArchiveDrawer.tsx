import React, { useState } from 'react';
import { Search, Star, Trash2, Calendar, ArrowRight, FolderOpen, Sparkles, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ValidationHistoryItem } from '../types';
import { useToast } from '../context/ToastContext';

interface ArchiveDrawerProps {
  history: ValidationHistoryItem[];
  onSelectHistoryItem: (item: ValidationHistoryItem) => void;
  onDeleteHistoryItem: (id: string) => void;
  onToggleStarHistoryItem: (id: string) => void;
  onClearAll: () => void;
}

export const ArchiveDrawer: React.FC<ArchiveDrawerProps> = ({
  history,
  onSelectHistoryItem,
  onDeleteHistoryItem,
  onToggleStarHistoryItem,
  onClearAll,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterIndustry, setFilterIndustry] = useState('ALL');
  const { showToast } = useToast();

  const filtered = history.filter((item) => {
    const matchesSearch =
      item.idea.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesIndustry =
      filterIndustry === 'ALL' || item.industry === filterIndustry;

    return matchesSearch && matchesIndustry;
  });

  const industries = Array.from(new Set(history.map((h) => h.industry)));

  const handleDelete = (id: string) => {
    onDeleteHistoryItem(id);
    showToast({
      type: 'info',
      title: 'Report Purged',
      description: `Record ${id} permanently removed from local store.`,
    });
  };

  const handleToggleStar = (id: string, isStarred: boolean) => {
    onToggleStarHistoryItem(id);
    showToast({
      type: 'success',
      title: !isStarred ? 'Report Bookmarked' : 'Bookmark Removed',
      description: `Record ${id} updated in priority cache.`,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-panel-interactive rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl min-h-[500px]"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <h2 className="text-base font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-purple-400" />
            Validation Archive Repository
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Encrypted local cache ({history.length} persistent venture reports)
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={() => {
              onClearAll();
              showToast({
                type: 'error',
                title: 'Repository Purged',
                description: 'All local validation histories have been cleared.',
              });
            }}
            className="text-xs text-rose-400 hover:text-rose-300 font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors bg-rose-950/40 hover:bg-rose-950/80 px-3 py-1.5 rounded-xl border border-rose-500/30"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Purge Repository
          </button>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-5 font-mono">
        <div className="md:col-span-2 relative">
          <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Filter saved ideas by keyword, vertical, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-3 py-2.5 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 outline-none focus:border-purple-500/80 transition-all shadow-inner"
          />
        </div>

        <div>
          <select
            value={filterIndustry}
            onChange={(e) => setFilterIndustry(e.target.value)}
            className="w-full py-2.5 px-3 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-slate-200 outline-none focus:border-purple-500/80 transition-all"
          >
            <option value="ALL">All Industry Verticals</option>
            {industries.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* History Items Grid or Rich Empty State */}
      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16 bg-slate-950/60 rounded-3xl border border-dashed border-purple-500/20 my-4 flex flex-col items-center justify-center p-8 space-y-4"
        >
          <div className="w-16 h-16 rounded-2xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.3)]">
            {history.length === 0 ? <Sparkles className="w-8 h-8 animate-pulse" /> : <Filter className="w-8 h-8" />}
          </div>
          <div>
            <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
              {history.length === 0 ? 'Archive Repository Empty' : 'No Matching Validation Records'}
            </h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto font-sans mt-1 leading-relaxed">
              {history.length === 0
                ? 'Launch your first AI venture validation to populate institutional report cards here.'
                : 'Try adjusting your search query or reset the industry filter dropdown above.'}
            </p>
          </div>
          {searchTerm || filterIndustry !== 'ALL' ? (
            <button
              onClick={() => {
                setSearchTerm('');
                setFilterIndustry('ALL');
              }}
              className="px-4 py-2 bg-purple-900/40 hover:bg-purple-900/80 border border-purple-500/40 text-purple-200 font-mono text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
            >
              Reset Filters
            </button>
          ) : null}
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -4, borderColor: 'rgba(168, 85, 247, 0.4)' }}
                transition={{ duration: 0.2 }}
                className="p-5 bg-slate-950/80 border border-white/10 transition-all rounded-2xl shadow-xl flex flex-col justify-between group relative hover:shadow-[0_15px_30px_-10px_rgba(168,85,247,0.2)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="px-2.5 py-1 bg-purple-950/80 text-purple-300 border border-purple-500/30 font-mono font-bold text-[10px] uppercase rounded-md">
                      {item.industry}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleStar(item.id, !!item.isStarred)}
                        className="text-slate-500 hover:text-amber-400 p-0.5 cursor-pointer transition-colors"
                      >
                        <Star className={`w-4 h-4 ${item.isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                      </button>
                      <span className="font-mono text-[10px] text-slate-400 font-bold">
                        {item.id}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm font-sans font-medium text-slate-100 line-clamp-2 leading-relaxed mb-4">
                    "{item.idea}"
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-base font-sans font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                      {item.score}<span className="text-[10px] font-mono text-slate-400 font-bold">/100</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-purple-400" />
                      {new Date(item.timestamp).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                      title="Delete Record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onSelectHistoryItem(item)}
                      className="px-3.5 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 rounded-xl shadow-[0_0_10px_rgba(168,85,247,0.3)] transition-all cursor-pointer"
                    >
                      <span>View</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
};
