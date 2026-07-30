import React from 'react';
import { RefreshCw, Download, Copy, Share2, Check, Sparkles, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { MagneticButton } from './common/MagneticButton';
import { ValidationReport } from '../types';
import { useToast } from '../context/ToastContext';

interface SidebarProps {
  report: ValidationReport;
  onRegenerate: () => void;
  onExportPdf: () => void;
  isRegenerating: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  report,
  onRegenerate,
  onExportPdf,
  isRegenerating,
}) => {
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const { showToast } = useToast();

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(report, null, 2));
    setCopied(true);
    showToast({
      type: 'success',
      title: 'JSON Export Copied',
      description: 'Raw report schema saved to your system clipboard.',
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShared(true);
    showToast({
      type: 'info',
      title: 'Share Link Copied',
      description: 'Dossier URL copied to clipboard.',
    });
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full lg:w-80 bg-slate-900/60 backdrop-blur-xl border-r border-white/10 p-5 flex flex-col gap-6 flex-shrink-0 z-10 shadow-2xl"
    >
      <div>
        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          ACTIVE VALIDATION SESSION
        </label>
        <motion.div
          whileHover={{ y: -2, borderColor: 'rgba(168, 85, 247, 0.4)' }}
          transition={{ duration: 0.2 }}
          className="p-4 bg-slate-950/70 rounded-2xl border border-white/10 shadow-inner transition-colors"
        >
          <p className="text-xs font-medium text-slate-200 line-clamp-3 leading-relaxed font-sans">
            "{report.idea}"
          </p>
          <div className="mt-3 flex items-center justify-between gap-2 pt-2 border-t border-white/5">
            <span className="px-2.5 py-1 bg-purple-500/10 text-purple-300 border border-purple-500/30 text-[10px] font-mono font-bold rounded-md uppercase tracking-wider">
              {report.industry || "SaaS"}
            </span>
            <span className="text-[10px] text-slate-400 font-mono font-bold">
              ID: {report.id}
            </span>
          </div>
        </motion.div>
      </div>

      <div className="space-y-3">
        <MagneticButton
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="w-full py-3 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-50 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.3)] uppercase tracking-wider text-xs flex items-center justify-center gap-2 border border-white/20 transition-all cursor-pointer group"
        >
          <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180 ${isRegenerating ? 'animate-spin text-purple-200' : ''}`} />
          {isRegenerating ? "Synthesizing Venture Report..." : "Regenerate Intelligence"}
        </MagneticButton>

        <MagneticButton
          onClick={onExportPdf}
          className="w-full py-2.5 bg-slate-800/60 hover:bg-slate-800 border border-white/10 text-slate-200 font-bold rounded-xl uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all cursor-pointer hover:border-white/20 group"
        >
          <Download className="w-3.5 h-3.5 text-cyan-400 transition-transform duration-200 group-hover:-translate-y-0.5" />
          Export Pitch Dossier (PDF)
        </MagneticButton>

        <div className="grid grid-cols-2 gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCopyJson}
            className="py-2.5 bg-slate-800/40 hover:bg-slate-800/80 border border-white/10 text-slate-300 text-[11px] font-mono font-bold rounded-xl uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:text-white"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-purple-400" />}
            {copied ? "Copied" : "JSON Data"}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleShare}
            className="py-2.5 bg-slate-800/40 hover:bg-slate-800/80 border border-white/10 text-slate-300 text-[11px] font-mono font-bold rounded-xl uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:text-white"
          >
            {shared ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-indigo-400" />}
            {shared ? "Copied" : "Share URL"}
          </motion.button>
        </div>
      </div>

      <div className="mt-auto">
        <motion.div
          whileHover={{ y: -2, borderColor: 'rgba(168, 85, 247, 0.5)' }}
          transition={{ duration: 0.2 }}
          className="p-4 rounded-2xl bg-gradient-to-br from-purple-950/40 to-indigo-950/40 border border-purple-500/30 relative overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.15)]"
        >
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-xs text-purple-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              Engine Metadata
            </p>
            <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-500/30">
              {report.meta?.latencyMs || 420}ms
            </span>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed font-sans font-normal">
            Neural synthesis by <strong className="text-purple-300">{report.meta?.modelUsed || 'Gemini 3.6 Flash'}</strong>. Confidence rating: <span className="text-emerald-400 font-mono font-bold">{report.meta?.confidenceScore || 92}%</span>.
          </p>
          <div className="mt-2 pt-2 border-t border-purple-500/20 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1"><Cpu className="w-3 h-3 text-cyan-400" /> Cloud Run</span>
            <span>Region: {report.region || 'Global'}</span>
          </div>
        </motion.div>
      </div>
    </motion.aside>
  );
};
