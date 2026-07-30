import React from 'react';

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="flex-1 p-4 md:p-6 space-y-4 animate-pulse">
      {/* Top Bento Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 h-64 glass-panel rounded-2xl p-6 flex flex-col justify-between">
          <div className="h-6 w-1/3 bg-slate-800/80 rounded-md" />
          <div className="space-y-3">
            <div className="h-4 w-full bg-slate-800/60 rounded" />
            <div className="h-4 w-5/6 bg-slate-800/60 rounded" />
            <div className="h-4 w-4/6 bg-slate-800/60 rounded" />
          </div>
          <div className="flex gap-3">
            <div className="h-8 w-24 bg-indigo-900/40 rounded-md" />
            <div className="h-8 w-24 bg-purple-900/40 rounded-md" />
          </div>
        </div>

        <div className="lg:col-span-4 h-64 glass-panel rounded-2xl p-6 flex flex-col items-center justify-center space-y-4">
          <div className="w-32 h-32 rounded-full border-4 border-slate-800/80 flex items-center justify-center">
            <div className="w-16 h-8 bg-slate-800/80 rounded" />
          </div>
          <div className="h-4 w-28 bg-slate-800/80 rounded" />
        </div>
      </div>

      {/* SWOT Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-48 glass-panel rounded-2xl p-5 space-y-3">
            <div className="h-5 w-24 bg-slate-800/80 rounded" />
            <div className="h-3 w-full bg-slate-800/50 rounded" />
            <div className="h-3 w-4/5 bg-slate-800/50 rounded" />
            <div className="h-3 w-2/3 bg-slate-800/50 rounded" />
          </div>
        ))}
      </div>

      {/* Bottom Row Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-56 glass-panel rounded-2xl p-5 space-y-3">
            <div className="h-5 w-28 bg-slate-800/80 rounded" />
            <div className="h-20 bg-slate-800/40 rounded-lg" />
            <div className="h-4 w-3/4 bg-slate-800/60 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};
