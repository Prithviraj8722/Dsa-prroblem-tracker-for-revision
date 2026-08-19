import React from 'react';
import {
  X,
  Calendar,
  Clock,
  ExternalLink,
  Edit2,
  Trash2,
  RotateCcw,
  CheckCircle2,
  Trophy,
  BrainCircuit,
  Play,
  FileText
} from 'lucide-react';
import {
  getDifficultyBadgeColor,
  getStatusBadge,
  formatDate,
  getRelativeRevisionLabel
} from '../utils/dateUtils';

export default function ProblemDetailModal({
  problem,
  isOpen,
  onClose,
  onOpenRevise,
  onOpenEdit,
  onDelete,
  onReset
}) {
  if (!isOpen || !problem) return null;

  const statusInfo = getStatusBadge(problem.dynamicStatus || problem.status);
  const relInfo = getRelativeRevisionLabel(problem.nextRevisionDate);

  const stages = [
    { key: 'firstSolve', name: 'First Solve', date: problem.firstSolvedDate, completed: Boolean(problem.firstSolvedDate) },
    { key: 'revision1', name: 'Revision 1', date: problem.revision1?.completedDate || problem.revision1?.scheduledDate, completed: problem.revision1?.status === 'Completed' },
    { key: 'revision2', name: 'Revision 2', date: problem.revision2?.completedDate || problem.revision2?.scheduledDate, completed: problem.revision2?.status === 'Completed' },
    { key: 'revision3', name: 'Revision 3', date: problem.revision3?.completedDate || problem.revision3?.scheduledDate, completed: problem.revision3?.status === 'Completed' },
    { key: 'revision4', name: 'Revision 4', date: problem.revision4?.completedDate || problem.revision4?.scheduledDate, completed: problem.revision4?.status === 'Completed' },
    { key: 'masteryReview', name: 'Mastery', date: problem.masteryReview?.completedDate || problem.masteryReview?.scheduledDate, completed: problem.masteryReview?.status === 'Completed' || problem.status === 'Mastered' }
  ];

  const history = problem.revisionHistory || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center space-x-2.5 mb-2">
              {problem.leetcodeNumber && (
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                  #{problem.leetcodeNumber}
                </span>
              )}
              <span className={`text-xs font-semibold px-2 py-0.5 rounded ${getDifficultyBadgeColor(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
              <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${statusInfo.classes}`}>
                {statusInfo.label}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">{problem.problemName}</h2>
            <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
              <span>{problem.category}</span>
              {problem.pattern && <span>• Pattern: <strong className="text-cyan-300 font-mono">{problem.pattern}</strong></span>}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onOpenEdit(problem)}
              className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
              title="Edit Problem"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(problem._id || problem.id)}
              className="p-2 rounded-lg bg-slate-800 text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition"
              title="Delete Problem"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 6-Stage Visual Roadmap */}
        <div className="my-5 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
            <span>Spaced Repetition Milestone Roadmap</span>
            {problem.nextRevisionDate && (
              <span className="text-cyan-400 lowercase font-mono">
                Next: {formatDate(problem.nextRevisionDate)} ({relInfo.text})
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            {stages.map((st, i) => (
              <div
                key={st.key}
                className={`p-2.5 rounded-lg border text-center transition ${
                  st.completed
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                    : problem.currentRevisionStage === i
                    ? 'bg-amber-950/30 border-amber-500/50 text-amber-300 ring-1 ring-amber-500/40'
                    : 'bg-slate-900/60 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-center mb-1">
                  {st.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : st.key === 'masteryReview' ? (
                    <Trophy className="w-4 h-4 text-slate-500" />
                  ) : (
                    <span className="w-4 h-4 rounded-full border border-slate-600 flex items-center justify-center text-[9px] font-mono">
                      {i}
                    </span>
                  )}
                </div>
                <div className="text-[11px] font-bold">{st.name}</div>
                <div className="text-[10px] font-mono mt-0.5 opacity-80">
                  {formatDate(st.date, 'dd MMM')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Info & Notes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="text-slate-400 text-xs font-medium">First Solved</div>
            <div className="text-sm font-bold font-mono text-white mt-1">
              {formatDate(problem.firstSolvedDate)}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Solve Time: {problem.firstSolveTime || 0} min
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="text-slate-400 text-xs font-medium">Next Due Date</div>
            <div className="text-sm font-bold font-mono text-cyan-300 mt-1">
              {formatDate(problem.nextRevisionDate)}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">{relInfo.text}</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
            <div className="text-slate-400 text-xs font-medium">External Link</div>
            {problem.solutionLink ? (
              <a
                href={problem.solutionLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center space-x-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
              >
                <span>Open Problem URL</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="text-xs text-slate-500 italic mt-1">No link provided</span>
            )}
          </div>
        </div>

        {/* Notes & Key Approaches */}
        {problem.notes && (
          <div className="mb-5 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center space-x-1.5">
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Notes & Approach</span>
            </div>
            <p className="text-xs text-slate-200 font-mono whitespace-pre-wrap leading-relaxed">
              {problem.notes}
            </p>
          </div>
        )}

        {/* Revision History Log */}
        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center justify-between">
            <span>Revision History ({history.length} attempts)</span>
          </h3>

          {history.length > 0 ? (
            <div className="rounded-xl border border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800">
                  <tr>
                    <th className="py-2 px-3">Revision</th>
                    <th className="py-2 px-3">Date</th>
                    <th className="py-2 px-3">Recall Performance</th>
                    <th className="py-2 px-3">Time</th>
                    <th className="py-2 px-3">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-900/40">
                  {history.map((hist, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40 transition">
                      <td className="py-2 px-3 font-semibold text-white">
                        {hist.revisionName || `Revision ${hist.revisionNumber}`}
                      </td>
                      <td className="py-2 px-3 font-mono text-slate-300">
                        {formatDate(hist.completedDate)}
                      </td>
                      <td className="py-2 px-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                          {hist.performance}
                        </span>
                      </td>
                      <td className="py-2 px-3 font-mono text-slate-300">{hist.timeTaken || 0}m</td>
                      <td className="py-2 px-3 text-slate-400 max-w-xs truncate">{hist.notes || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-3 text-center text-xs text-slate-500 rounded-xl bg-slate-950/40 border border-slate-800">
              No revisions completed yet. Complete your first scheduled revision to see history here!
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div>
            {problem.status === 'Mastered' && (
              <button
                onClick={() => onReset(problem._id || problem.id)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 border border-purple-500/30 text-xs font-semibold transition"
                title="Return to Revision System"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Review Again (Reset Mastery)</span>
              </button>
            )}
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenRevise(problem);
              }}
              className="flex items-center space-x-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Revise Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
