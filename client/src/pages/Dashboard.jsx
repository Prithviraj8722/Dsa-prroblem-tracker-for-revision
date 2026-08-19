import React from 'react';
import {
  BrainCircuit,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Trophy,
  Flame,
  Plus,
  Layers,
  FileSpreadsheet,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import WeeklyReviewCard from '../components/WeeklyReviewCard';
import TodayRevisions from '../components/TodayRevisions';
import DifficultyChart from '../components/DifficultyChart';
import TopicProgress from '../components/TopicProgress';

export default function Dashboard({
  stats,
  todayRevisions,
  upcomingRevisions,
  problems,
  onOpenReviseModal,
  onOpenDetailModal,
  onOpenAddModal,
  onOpenSolveModal,
  onOpenExcelModal,
  onSeedSample,
  onSeedNeetCode
}) {
  const overview = stats?.overview || {};
  const weekly = stats?.weekly || {};
  const categoryProgress = stats?.categoryProgress || [];
  const difficultyDistribution = stats?.difficultyDistribution || [];

  const total = overview.totalProblems || 0;
  const solved = overview.solvedProblems || 0;
  const remaining = overview.remainingProblems || 0;
  const dueToday = overview.dueToday || 0;
  const overdue = overview.overdue || 0;
  const mastered = overview.mastered || 0;
  const progressPct = overview.progressPercentage || 0;
  const streak = overview.streak || 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Top Banner / Welcome if 0 solved */}
      {solved === 0 && (
        <div className="glass-panel rounded-2xl p-6 border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              Welcome to your DSA Spaced Repetition Tracker 👋
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-xl">
              Solve problems and let the smart spaced repetition scheduler automatically optimize your memory recall intervals (1d $\rightarrow$ 3d $\rightarrow$ 7d $\rightarrow$ 14d $\rightarrow$ 30d).
            </p>
          </div>
          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={onSeedSample}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/40 text-xs font-bold transition shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>Load Demo Data</span>
            </button>
            <button
              onClick={onOpenAddModal}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add First Problem</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <StatCard
          title="Solved"
          value={`${solved} / ${total}`}
          subvalue={`${progressPct}% of NeetCode 150`}
          trend={`${progressPct}%`}
          icon={CheckCircle2}
          colorScheme="cyan"
        />
        <StatCard
          title="Due Today"
          value={dueToday}
          subvalue="Ready for revision"
          trend={dueToday > 0 ? "Action needed" : "Clear"}
          icon={Clock}
          colorScheme="amber"
        />
        <StatCard
          title="Overdue"
          value={overdue}
          subvalue="Past revision date"
          trend={overdue > 0 ? "Urgent" : "0"}
          icon={AlertTriangle}
          colorScheme="rose"
        />
        <StatCard
          title="Mastered"
          value={mastered}
          subvalue="5+ revisions completed"
          trend={`${total > 0 ? Math.round((mastered / total) * 100) : 0}%`}
          icon={Trophy}
          colorScheme="purple"
        />
        <StatCard
          title="Remaining"
          value={remaining}
          subvalue="Problems left to solve"
          icon={Layers}
          colorScheme="indigo"
        />
        <StatCard
          title="DSA Streak"
          value={`${streak}d`}
          subvalue="Consecutive active days"
          trend="🔥 Active"
          icon={Flame}
          colorScheme="amber"
        />
      </div>

      {/* Weekly Review Summary */}
      <WeeklyReviewCard weekly={weekly} streak={streak} />

      {/* Section 5: Today's Revision Queue */}
      <TodayRevisions
        todayData={todayRevisions}
        upcomingData={upcomingRevisions}
        onOpenReviseModal={onOpenReviseModal}
        onOpenDetailModal={onOpenDetailModal}
        onOpenAddModal={onOpenAddModal}
      />

      {/* Analytics & Topic Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <DifficultyChart difficultyDistribution={difficultyDistribution} />
        </div>
        <div className="lg:col-span-2">
          <div className="flex flex-col justify-between h-full">
            <TopicProgress
              categoryProgress={categoryProgress.slice(0, 6)}
              problems={problems}
              onOpenRevise={onOpenReviseModal}
              onOpenDetail={onOpenDetailModal}
              onOpenSolve={onOpenSolveModal}
            />
            <div className="mt-3 text-right">
              <Link
                to="/topics"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
              >
                <span>View all 18 NeetCode Topics</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
