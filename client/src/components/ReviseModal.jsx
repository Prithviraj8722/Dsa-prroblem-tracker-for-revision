import React, { useState, useEffect } from 'react';
import {
  X,
  Clock,
  ExternalLink,
  BrainCircuit,
  Sparkles,
  Timer,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Trophy
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { getDifficultyBadgeColor, formatDate } from '../utils/dateUtils';
import { addDays, format } from 'date-fns';

const PERFORMANCE_OPTIONS = [
  {
    value: "Couldn't solve",
    label: "Couldn't solve",
    desc: 'Struggled or had to check full solution',
    interval: '+1 day',
    days: 1,
    color: 'border-rose-500/30 hover:border-rose-500 bg-rose-950/20 text-rose-300'
  },
  {
    value: 'Needed a hint',
    label: 'Needed a hint',
    desc: 'Remembered high-level concept but needed clues',
    interval: '+2 days',
    days: 2,
    color: 'border-amber-500/30 hover:border-amber-500 bg-amber-950/20 text-amber-300'
  },
  {
    value: 'Solved with difficulty',
    label: 'Solved with difficulty',
    desc: 'Solved but took time or had syntax/edge case issues',
    interval: '+3 days',
    days: 3,
    color: 'border-yellow-500/30 hover:border-yellow-500 bg-yellow-950/20 text-yellow-300'
  },
  {
    value: 'Solved independently',
    label: 'Solved independently',
    desc: 'Clear solution and clean code without assistance',
    interval: '+7 days',
    days: 7,
    color: 'border-cyan-500/30 hover:border-cyan-500 bg-cyan-950/20 text-cyan-300'
  },
  {
    value: 'Solved instantly',
    label: 'Solved instantly',
    desc: 'Instant recall, optimal time/space complexity',
    interval: '+14 days',
    days: 14,
    color: 'border-emerald-500/30 hover:border-emerald-500 bg-emerald-950/20 text-emerald-300'
  }
];

export default function ReviseModal({ problem, isOpen, onClose, onComplete }) {
  if (!isOpen || !problem) return null;

  const stageNames = {
    1: 'Revision 1',
    2: 'Revision 2',
    3: 'Revision 3',
    4: 'Revision 4',
    5: 'Mastery Review'
  };

  const currentStage = problem.currentRevisionStage || 1;
  const stageTitle = stageNames[currentStage] || `Revision ${currentStage}`;

  const [performance, setPerformance] = useState('Solved independently');
  const [timeTaken, setTimeTaken] = useState(10);
  const [notes, setNotes] = useState(problem.notes || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Stopwatch timer state
  const [seconds, setSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    if (timerRunning) {
      interval = setInterval(() => {
        setSeconds(prev => {
          const next = prev + 1;
          setTimeTaken(Math.max(1, Math.round(next / 60)));
          return next;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerRunning]);

  const formatTimer = () => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Preview next revision date
  const selectedOption = PERFORMANCE_OPTIONS.find(o => o.value === performance) || PERFORMANCE_OPTIONS[3];
  let calculatedNextDate = addDays(new Date(), selectedOption.days);
  let willBeMastered = false;

  if (currentStage >= 5) {
    if (performance === 'Solved independently' || performance === 'Solved instantly') {
      willBeMastered = true;
    }
  } else if (currentStage === 4) {
    if (performance === 'Solved instantly') {
      calculatedNextDate = addDays(new Date(), 30);
    } else if (performance === 'Solved independently') {
      calculatedNextDate = addDays(new Date(), 21);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onComplete(problem._id || problem.id, {
        performance,
        timeTaken: Number(timeTaken) || 1,
        notes,
        completedDate: new Date()
      });

      // Confetti celebration
      confetti({
        particleCount: willBeMastered ? 120 : 60,
        spread: 70,
        origin: { y: 0.6 }
      });

      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center space-x-2.5 mb-1.5">
              {problem.leetcodeNumber ? (
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                  #{problem.leetcodeNumber}
                </span>
              ) : null}
              <span className={`text-xs font-semibold px-2 py-0.5 rounded ${getDifficultyBadgeColor(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                {stageTitle}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">{problem.problemName}</h2>
            <div className="text-xs text-slate-400 mt-1 flex items-center space-x-2">
              <span>{problem.category}</span>
              {problem.pattern && <span>• Pattern: {problem.pattern}</span>}
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* LeetCode Link & Previous Notes */}
        <div className="my-4 flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-950/80 border border-slate-800">
          <div className="text-xs text-slate-300">
            {problem.notes ? (
              <span><strong className="text-slate-400">Previous Approach:</strong> {problem.notes}</span>
            ) : (
              <span className="text-slate-500 italic">No previous notes recorded for this problem.</span>
            )}
          </div>
          {problem.solutionLink && (
            <a
              href={problem.solutionLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 bg-cyan-950/60 border border-cyan-800/80 px-2.5 py-1 rounded-lg transition"
            >
              <span>Open on LeetCode</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Stopwatch & Time Taken */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Timer className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  Revision Stopwatch
                </span>
                <span className="text-xl font-mono font-bold text-white">{formatTimer()}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setTimerRunning(!timerRunning)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition ${
                  timerRunning
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                }`}
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{timerRunning ? 'Pause' : 'Start'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSeconds(0);
                }}
                className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition"
                title="Reset timer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center space-x-1.5 ml-2">
                <label className="text-xs text-slate-400 font-medium">Time (min):</label>
                <input
                  type="number"
                  min="1"
                  max="300"
                  value={timeTaken}
                  onChange={(e) => setTimeTaken(e.target.value)}
                  className="w-16 px-2 py-1 text-xs font-mono rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          </div>

          {/* Recall / Memory Rating (Adaptive Spaced Repetition) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              How well did you remember the solution?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PERFORMANCE_OPTIONS.map(opt => {
                const isSelected = performance === opt.value;
                return (
                  <div
                    key={opt.value}
                    onClick={() => setPerformance(opt.value)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start justify-between ${
                      isSelected
                        ? `${opt.color} border-opacity-100 ring-2 ring-cyan-500/50 shadow-md`
                        : 'border-slate-800 bg-slate-950/40 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-white flex items-center space-x-1.5">
                        <span>{opt.label}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{opt.desc}</p>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-cyan-400 font-semibold whitespace-nowrap ml-2">
                      {opt.interval}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dynamic Next Revision Preview */}
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/20 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              {willBeMastered ? (
                <Trophy className="w-5 h-5 text-yellow-400" />
              ) : (
                <BrainCircuit className="w-5 h-5 text-cyan-400" />
              )}
              <div>
                <span className="text-xs font-bold text-white block">
                  {willBeMastered ? 'Mastery Achievement!' : 'Calculated Next Revision:'}
                </span>
                <span className="text-xs text-slate-400">
                  {willBeMastered
                    ? 'This problem will be marked as Mastered! 🏆'
                    : `Scheduled for ${format(calculatedNextDate, 'EEEE, dd MMMM yyyy')}`}
                </span>
              </div>
            </div>
            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              {willBeMastered ? 'Mastered' : selectedOption.interval}
            </span>
          </div>

          {/* Revision Notes */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Revision Notes & Key Insights
            </label>
            <textarea
              rows="3"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Remember to handle duplicate values; edge case when target is 0; prefix sum optimization..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono resize-none"
            />
          </div>

          {/* Action Buttons */}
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
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all active:scale-95 disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isSubmitting ? 'Recording...' : 'Complete Revision'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
