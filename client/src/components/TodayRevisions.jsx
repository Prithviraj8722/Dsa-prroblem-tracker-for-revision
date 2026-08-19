import React, { useState } from 'react';
import {
  Clock,
  AlertCircle,
  CheckCircle2,
  Calendar,
  ExternalLink,
  ChevronRight,
  Flame,
  Layers,
  Sparkles,
  Play
} from 'lucide-react';
import {
  getDifficultyBadgeColor,
  getRelativeRevisionLabel,
  formatShortDate
} from '../utils/dateUtils';

export default function TodayRevisions({
  todayData,
  upcomingData,
  onOpenReviseModal,
  onOpenDetailModal,
  onOpenAddModal
}) {
  const [filterTab, setFilterTab] = useState('all'); // 'all', 'overdue', 'dueToday', 'upcoming'

  const dueToday = todayData?.dueToday || [];
  const overdue = todayData?.overdue || [];
  const allDue = todayData?.allDue || [];
  const upcoming = upcomingData || [];

  let displayedProblems = [];
  if (filterTab === 'all') displayedProblems = allDue;
  else if (filterTab === 'overdue') displayedProblems = overdue;
  else if (filterTab === 'dueToday') displayedProblems = dueToday;
  else if (filterTab === 'upcoming') displayedProblems = upcoming;

  const stageLabels = {
    1: 'Revision 1',
    2: 'Revision 2',
    3: 'Revision 3',
    4: 'Revision 4',
    5: 'Mastery Review'
  };

  return (
    <section id="today-revisions" className="glass-panel rounded-2xl p-6 border border-slate-800">
      {/* Section Header with Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-4 mb-6">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
                Today's Revision Queue
                <span className="text-xs px-2 py-0.5 rounded-full font-mono bg-slate-800 text-slate-300 border border-slate-700">
                  {allDue.length} Due
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Spaced repetition prompts scheduled for maximum memory retention
              </p>
            </div>
          </div>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center space-x-1 p-1 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
          <button
            onClick={() => setFilterTab('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition ${
              filterTab === 'all'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Due ({allDue.length})
          </button>
          <button
            onClick={() => setFilterTab('overdue')}
            className={`px-3 py-1.5 rounded-lg font-medium transition ${
              filterTab === 'overdue'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Overdue ({overdue.length})
          </button>
          <button
            onClick={() => setFilterTab('dueToday')}
            className={`px-3 py-1.5 rounded-lg font-medium transition ${
              filterTab === 'dueToday'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Due Today ({dueToday.length})
          </button>
          <button
            onClick={() => setFilterTab('upcoming')}
            className={`px-3 py-1.5 rounded-lg font-medium transition ${
              filterTab === 'upcoming'
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Upcoming ({upcoming.length})
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      {displayedProblems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedProblems.map(problem => {
            const relInfo = getRelativeRevisionLabel(problem.nextRevisionDate);
            const isOverdue = relInfo.type === 'overdue';
            const isDue = relInfo.type === 'due';
            const stage = stageLabels[problem.currentRevisionStage] || 'Revision 1';

            return (
              <div
                key={problem._id || problem.id}
                className={`glass-card rounded-xl p-5 border relative overflow-hidden flex flex-col justify-between ${
                  isOverdue
                    ? 'border-rose-500/30 hover:border-rose-500/50 bg-rose-950/10'
                    : isDue
                    ? 'border-amber-500/30 hover:border-amber-500/50 bg-amber-950/10'
                    : 'border-slate-800 hover:border-slate-700 bg-slate-900/40'
                }`}
              >
                {/* Top Row: LeetCode # & Category & Stage */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center space-x-2">
                      {problem.leetcodeNumber ? (
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                          #{problem.leetcodeNumber}
                        </span>
                      ) : null}
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${getDifficultyBadgeColor(problem.difficulty)}`}>
                        {problem.difficulty}
                      </span>
                    </div>

                    {/* Stage Badge */}
                    <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-slate-800/80 text-indigo-300 border border-slate-700">
                      {stage}
                    </span>
                  </div>

                  {/* Problem Name & Category */}
                  <h3
                    onClick={() => onOpenDetailModal(problem)}
                    className="text-base font-bold text-white hover:text-cyan-400 transition cursor-pointer line-clamp-1"
                    title={problem.problemName}
                  >
                    {problem.problemName}
                  </h3>

                  <div className="flex items-center space-x-2 text-xs text-slate-400 mt-1">
                    <span>{problem.category}</span>
                    {problem.pattern && (
                      <>
                        <span>•</span>
                        <span className="text-cyan-400/80 font-mono text-[11px]">{problem.pattern}</span>
                      </>
                    )}
                  </div>

                  {/* Previous Notes snippet if exists */}
                  {problem.notes && (
                    <div className="mt-3 p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-300 line-clamp-2 italic">
                      💡 {problem.notes}
                    </div>
                  )}
                </div>

                {/* Bottom Row: Status Tag & Revise Button */}
                <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        isOverdue ? 'bg-rose-500 animate-ping' : isDue ? 'bg-amber-400' : 'bg-slate-500'
                      }`}
                    />
                    <span
                      className={`text-xs font-medium ${
                        isOverdue ? 'text-rose-400 font-semibold' : isDue ? 'text-amber-300' : 'text-slate-400'
                      }`}
                    >
                      {relInfo.text}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {problem.solutionLink && (
                      <a
                        href={problem.solutionLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                        title="Open on LeetCode"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      onClick={() => onOpenReviseModal(problem)}
                      className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-black font-semibold text-xs border border-cyan-500/40 hover:border-cyan-400 transition-all active:scale-95 shadow-sm"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Revise Now</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="py-12 flex flex-col items-center justify-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3 shadow-lg shadow-emerald-500/10">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-white">
            {filterTab === 'upcoming'
              ? 'No upcoming revisions scheduled'
              : filterTab === 'overdue'
              ? 'No overdue revisions!'
              : "🎉 No revisions due right now! You're all caught up."}
          </h3>
          <p className="text-xs text-slate-400 max-w-md mt-1 mb-4">
            Great job staying on top of your spaced repetition schedule. Solve a new problem from the list or take a break!
          </p>
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenAddModal}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
            >
              Add Problem
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
