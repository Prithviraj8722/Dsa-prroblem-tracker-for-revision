import React from 'react';
import { X, ExternalLink, CheckCircle2, Circle, Calendar, Trash2 } from 'lucide-react';
import { formatDate } from '../utils/dateUtils';

export default function ProblemDetailsModal({
  problem,
  isOpen,
  onClose,
  onMarkRevised,
  onDelete
}) {
  if (!isOpen || !problem) return null;

  const revisions = [
    { num: 1, name: 'Revision 1 (+7d)', data: problem.revision1 },
    { num: 2, name: 'Revision 2 (+10d)', data: problem.revision2 },
    { num: 3, name: 'Revision 3 (+20d)', data: problem.revision3 },
    { num: 4, name: 'Revision 4 (+30d)', data: problem.revision4 }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
              {problem.topic}
            </span>
            <h2 className="text-xl font-bold text-white mt-1.5">{problem.problemName}</h2>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => {
                if (window.confirm('Delete this problem?')) {
                  onDelete(problem._id);
                  onClose();
                }
              }}
              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition"
              title="Delete Problem"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Solved Date & Problem Link */}
        <div className="my-4 grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
          <div>
            <span className="text-slate-500 font-medium">Solved:</span>
            <div className="text-white font-mono font-bold mt-0.5">
              {formatDate(problem.solvedDate, 'd MMMM yyyy')}
            </div>
          </div>
          <div>
            <span className="text-slate-500 font-medium">Problem Link:</span>
            <div className="mt-0.5">
              {problem.problemLink ? (
                <a
                  href={problem.problemLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center space-x-1"
                >
                  <span>Open Problem</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span className="text-slate-600 italic">No link</span>
              )}
            </div>
          </div>
        </div>

        {/* Notes */}
        {problem.notes && (
          <div className="mb-5 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
            <div className="text-slate-400 font-semibold mb-1">Notes:</div>
            <div className="text-slate-200 font-mono whitespace-pre-wrap">{problem.notes}</div>
          </div>
        )}

        {/* Revision Schedule */}
        <div>
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2.5">
            Revision Schedule:
          </div>

          <div className="space-y-2">
            {/* First Solved */}
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-300 font-medium">
                  Solved — <span className="font-mono text-white">{formatDate(problem.solvedDate, 'd MMM')}</span>
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-mono">Day 0</span>
            </div>

            {/* Revision 1, 2, 3, 4 */}
            {revisions.map((rev) => {
              const isDone = rev.data?.completed;
              return (
                <div
                  key={rev.num}
                  className={`p-3 rounded-xl border flex items-center justify-between text-xs transition ${
                    isDone
                      ? 'bg-emerald-950/20 border-emerald-500/30'
                      : 'bg-slate-950/80 border-slate-800'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                    <span className={isDone ? 'text-emerald-300 font-medium' : 'text-slate-300'}>
                      {rev.name} —{' '}
                      <span className="font-mono font-semibold">
                        {isDone
                          ? `Completed ${formatDate(rev.data.completedDate, 'd MMM')}`
                          : formatDate(rev.data?.date, 'd MMM')}
                      </span>
                    </span>
                  </div>

                  {!isDone && (
                    <button
                      onClick={() => onMarkRevised(problem._id, rev.num)}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-black font-bold text-[11px] border border-emerald-500/40 transition active:scale-95"
                    >
                      Mark Revised
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-3 border-t border-slate-800 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
