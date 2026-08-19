import React, { useState } from 'react';
import { X, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { format, addDays } from 'date-fns';
import { getDifficultyBadgeColor } from '../utils/dateUtils';
import confetti from 'canvas-confetti';

export default function SolveModal({ problem, isOpen, onClose, onSolve }) {
  if (!isOpen || !problem) return null;

  const [solvedDate, setSolvedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [solveTime, setSolveTime] = useState(20);
  const [notes, setNotes] = useState(problem.notes || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSolve(problem._id || problem.id, {
        solvedDate,
        solveTime: Number(solveTime) || 20,
        notes
      });
      confetti({ particleCount: 50, spread: 60 });
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 my-8 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              {problem.leetcodeNumber && (
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                  #{problem.leetcodeNumber}
                </span>
              )}
              <span className={`text-xs font-semibold px-2 py-0.5 rounded ${getDifficultyBadgeColor(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
            </div>
            <h2 className="text-lg font-bold text-white">Mark Problem as Solved</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20">
            <div className="flex items-center space-x-2 text-xs font-bold text-cyan-300">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Revision 1 will be automatically scheduled for tomorrow!</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Solve Date</label>
              <input
                type="date"
                required
                value={solvedDate}
                onChange={(e) => setSolvedDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Time Taken (Minutes)</label>
              <input
                type="number"
                min="1"
                required
                value={solveTime}
                onChange={(e) => setSolveTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Notes & Key Approach</label>
            <textarea
              rows="3"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Hash map approach O(N) time; remember edge cases..."
              className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono resize-none"
            />
          </div>

          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all active:scale-95 disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isSubmitting ? 'Saving...' : 'Mark Solved & Schedule'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
