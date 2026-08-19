import React from 'react';
import { CheckCircle2, Clock, Calendar, ExternalLink, ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home({
  data,
  onMarkRevised,
  onOpenDetails
}) {
  const stats = data?.stats || { problemsSolved: 0, revisionsCompleted: 0, dueTodayCount: 0 };
  const todayRevisions = data?.todayRevisions || [];
  const upcomingRevisions = data?.upcomingRevisions || [];

  return (
    <div className="space-y-8 animate-in fade-in duration-150">
      {/* 1. Simple Top Progress */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Problems Solved */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400 font-medium">Problems Solved</div>
            <div className="text-2xl font-bold font-mono text-white mt-1">
              {stats.problemsSolved}
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
            #
          </div>
        </div>

        {/* Revisions Completed */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400 font-medium">Revisions Completed</div>
            <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
              {stats.revisionsCompleted}
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            ✓
          </div>
        </div>

        {/* Problems Due Today */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400 font-medium">Problems Due Today</div>
            <div className={`text-2xl font-bold font-mono mt-1 ${stats.dueTodayCount > 0 ? 'text-amber-400' : 'text-slate-300'}`}>
              {stats.dueTodayCount}
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
            !
          </div>
        </div>
      </div>

      {/* 2. Today's Revision Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <span>Today's Revision</span>
            {todayRevisions.length > 0 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {todayRevisions.length} Due
              </span>
            )}
          </h2>
          <span className="text-xs text-slate-500">
            Problems scheduled for review
          </span>
        </div>

        {todayRevisions.length > 0 ? (
          <div className="divide-y divide-slate-800/80">
            {todayRevisions.map((item, idx) => (
              <div
                key={item._id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="flex items-start space-x-3">
                  <span className="text-xs font-mono font-bold text-slate-500 mt-0.5">
                    {idx + 1}.
                  </span>
                  <div>
                    <div
                      onClick={() => onOpenDetails(item._id)}
                      className="text-sm font-bold text-white hover:text-cyan-400 cursor-pointer transition"
                    >
                      {item.problemName}
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-slate-400 mt-0.5">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium text-[11px]">
                        {item.topic}
                      </span>
                      <span>•</span>
                      <span className="font-semibold text-amber-300">
                        {item.revisionStageName}
                      </span>
                      {item.notes && (
                        <>
                          <span>•</span>
                          <span className="text-slate-400 italic truncate max-w-xs">{item.notes}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Mark Revised Action */}
                <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                  {item.problemLink && (
                    <a
                      href={item.problemLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                      title="Open problem link"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    onClick={() => onMarkRevised(item._id, item.currentRevisionNumber)}
                    className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-sm transition active:scale-95"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark Revised</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center">
            <div className="text-2xl mb-1">🎉</div>
            <div className="text-sm font-bold text-white">No revisions today 🎉</div>
            <p className="text-xs text-slate-400 mt-1">
              You are all caught up for today! Add new problems as you solve them.
            </p>
            <div className="mt-4">
              <Link
                to="/add"
                className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Solved Problem</span>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* 3. Upcoming Revisions Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
        <div className="border-b border-slate-800 pb-3 mb-4">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-cyan-400" />
            <span>Upcoming Revisions</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Overview of what needs revision over the coming days
          </p>
        </div>

        {upcomingRevisions.length > 0 ? (
          <div className="space-y-4">
            {upcomingRevisions.map((group) => (
              <div key={group.dateKey} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-wider mb-2">
                  {group.dateKey}
                </div>
                <div className="space-y-1.5">
                  {group.problems.map((p) => (
                    <div
                      key={p._id}
                      onClick={() => onOpenDetails(p._id)}
                      className="flex items-center justify-between text-xs py-1 px-2 rounded hover:bg-slate-900 cursor-pointer text-slate-300 hover:text-white transition"
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-slate-500">•</span>
                        <span className="font-semibold">{p.problemName}</span>
                        <span className="text-[11px] text-slate-500">({p.topic})</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">
                        {p.revisionStageName}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-6 text-center text-xs text-slate-500">
            No upcoming revisions scheduled yet.
          </div>
        )}
      </div>
    </div>
  );
}
