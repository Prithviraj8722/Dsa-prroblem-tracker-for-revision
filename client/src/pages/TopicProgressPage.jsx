import React from 'react';
import TopicProgress from '../components/TopicProgress';
import { Layers } from 'lucide-react';

export default function TopicProgressPage({
  categoryProgress = [],
  problems = [],
  onOpenRevise,
  onOpenDetail,
  onOpenSolve
}) {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
          <Layers className="w-6 h-6 text-indigo-400" />
          <span>DSA Topics & Patterns</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Deep-dive into all 18 NeetCode 150 topic categories and track completion
        </p>
      </div>

      <TopicProgress
        categoryProgress={categoryProgress}
        problems={problems}
        onOpenRevise={onOpenRevise}
        onOpenDetail={onOpenDetail}
        onOpenSolve={onOpenSolve}
      />
    </div>
  );
}
