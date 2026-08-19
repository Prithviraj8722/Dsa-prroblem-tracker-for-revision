import React, { useState } from 'react';
import { Layers, ChevronDown, ChevronRight, CheckCircle2, Play, Trophy, ExternalLink } from 'lucide-react';
import { getDifficultyBadgeColor, getStatusBadge } from '../utils/dateUtils';

export default function TopicProgress({
  categoryProgress = [],
  problems = [],
  onOpenRevise,
  onOpenDetail,
  onOpenSolve
}) {
  const [expandedTopic, setExpandedTopic] = useState(null);

  const toggleTopic = (catName) => {
    setExpandedTopic(prev => (prev === catName ? null : catName));
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-slate-800">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-wide">
              NeetCode Topic Progress
            </h2>
            <p className="text-xs text-slate-400">
              Track mastery by pattern & category
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {categoryProgress.map(cat => {
          const isExpanded = expandedTopic === cat.category;
          const topicProblems = problems.filter(p => p.category === cat.category);
          const isAllSolved = cat.total > 0 && cat.solved === cat.total;

          return (
            <div
              key={cat.category}
              className={`rounded-xl border transition-all duration-200 ${
                isExpanded
                  ? 'bg-slate-900/90 border-cyan-500/40 shadow-lg'
                  : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Category Header Card */}
              <div
                onClick={() => toggleTopic(cat.category)}
                className="p-4 cursor-pointer flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-white hover:text-cyan-400 transition">
                      {cat.category}
                    </span>
                    {isAllSolved && (
                      <Trophy className="w-3.5 h-3.5 text-yellow-400" title="Category Completed!" />
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-slate-300">
                      {cat.solved} / {cat.total}
                    </span>
                    <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                      {cat.percentage}%
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-950 rounded-full h-2 mt-3 overflow-hidden border border-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isAllSolved
                        ? 'bg-gradient-to-r from-emerald-400 to-teal-400'
                        : cat.percentage > 50
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500'
                        : 'bg-gradient-to-r from-cyan-600 to-indigo-600'
                    }`}
                    style={{ width: `${Math.min(100, Math.max(0, cat.percentage))}%` }}
                  />
                </div>
              </div>

              {/* Collapsible Problems List for this Topic */}
              {isExpanded && (
                <div className="border-t border-slate-800/80 p-3 bg-slate-950/60 rounded-b-xl space-y-2 animate-in fade-in duration-150">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-1">
                    Problems in {cat.category} ({topicProblems.length})
                  </div>

                  {topicProblems.map(prob => {
                    const dynamicStatus = prob.dynamicStatus || prob.status;
                    const statusBadge = getStatusBadge(dynamicStatus);
                    const isDue = dynamicStatus === 'Revision Due' || dynamicStatus === 'Overdue';

                    return (
                      <div
                        key={prob._id || prob.id}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-xs transition"
                      >
                        <div className="flex items-center space-x-2.5 min-w-0">
                          {prob.leetcodeNumber && (
                            <span className="text-[10px] font-mono font-semibold text-slate-400">
                              #{prob.leetcodeNumber}
                            </span>
                          )}
                          <span
                            onClick={() => onOpenDetail(prob)}
                            className="font-semibold text-white hover:text-cyan-400 cursor-pointer truncate"
                          >
                            {prob.problemName}
                          </span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${getDifficultyBadgeColor(prob.difficulty)}`}>
                            {prob.difficulty}
                          </span>
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full ${statusBadge.classes}`}>
                            {statusBadge.label}
                          </span>

                          {!prob.firstSolvedDate ? (
                            <button
                              onClick={() => onOpenSolve(prob)}
                              className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 hover:bg-blue-500 hover:text-white text-[10px] font-semibold border border-blue-500/30 transition"
                            >
                              Solve
                            </button>
                          ) : (
                            <button
                              onClick={() => onOpenRevise(prob)}
                              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                                isDue
                                  ? 'bg-cyan-500 text-black font-bold'
                                  : 'bg-slate-800 text-slate-300 hover:text-cyan-300'
                              }`}
                            >
                              Revise
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
