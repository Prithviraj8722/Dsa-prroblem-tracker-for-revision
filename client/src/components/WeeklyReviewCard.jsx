import React from 'react';
import { Flame, CheckCircle2, RefreshCw, Trophy, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function WeeklyReviewCard({ weekly, streak }) {
  const solved = weekly?.solved || 0;
  const revisions = weekly?.revisions || 0;
  const mastered = weekly?.mastered || 0;
  const overdue = weekly?.overdue || 0;

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4 mb-5">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-base font-bold text-white tracking-wide">Weekly DSA Progress</h3>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              Active Week
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Your problem-solving pace and spaced repetition consistency
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/15 to-orange-500/15 border border-amber-500/30 text-amber-300 font-bold text-sm">
            <Flame className="w-5 h-5 text-amber-400 fill-amber-400 animate-pulse-subtle" />
            <span>{streak} Day DSA Streak</span>
          </div>
          <Link
            to="/analytics"
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 transition"
            title="View Detailed Analytics"
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Solved this week */}
        <div className="bg-slate-900/60 rounded-xl p-3.5 border border-slate-800 hover:border-slate-700 transition">
          <div className="flex items-center space-x-2 text-slate-400 text-xs font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
            <span>Solved</span>
          </div>
          <div className="mt-2 text-2xl font-bold font-mono text-white">{solved}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">new problems</div>
        </div>

        {/* Revisions completed */}
        <div className="bg-slate-900/60 rounded-xl p-3.5 border border-slate-800 hover:border-slate-700 transition">
          <div className="flex items-center space-x-2 text-slate-400 text-xs font-medium">
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Revisions</span>
          </div>
          <div className="mt-2 text-2xl font-bold font-mono text-cyan-300">{revisions}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">sessions completed</div>
        </div>

        {/* Mastered this week */}
        <div className="bg-slate-900/60 rounded-xl p-3.5 border border-slate-800 hover:border-slate-700 transition">
          <div className="flex items-center space-x-2 text-slate-400 text-xs font-medium">
            <Trophy className="w-3.5 h-3.5 text-purple-400" />
            <span>Mastered</span>
          </div>
          <div className="mt-2 text-2xl font-bold font-mono text-purple-300">{mastered}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">unlocked mastery</div>
        </div>

        {/* Overdue */}
        <div className="bg-slate-900/60 rounded-xl p-3.5 border border-slate-800 hover:border-slate-700 transition">
          <div className="flex items-center space-x-2 text-slate-400 text-xs font-medium">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            <span>Overdue</span>
          </div>
          <div className={`mt-2 text-2xl font-bold font-mono ${overdue > 0 ? 'text-rose-400' : 'text-slate-300'}`}>
            {overdue}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {overdue > 0 ? 'needs attention' : 'all caught up'}
          </div>
        </div>
      </div>
    </div>
  );
}
