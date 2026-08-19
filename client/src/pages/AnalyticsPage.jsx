import React from 'react';
import {
  BrainCircuit,
  Flame,
  Award,
  Clock,
  CheckCircle2,
  Trophy,
  Zap,
  TrendingUp
} from 'lucide-react';
import DifficultyChart from '../components/DifficultyChart';
import WeeklyReviewCard from '../components/WeeklyReviewCard';
import StatCard from '../components/StatCard';

export default function AnalyticsPage({ stats, problems }) {
  const overview = stats?.overview || {};
  const weekly = stats?.weekly || {};
  const difficultyDistribution = stats?.difficultyDistribution || [];

  // Calculate memory recall distribution from revision histories
  const recallMap = {
    'Solved instantly': 0,
    'Solved independently': 0,
    'Solved with difficulty': 0,
    'Needed a hint': 0,
    "Couldn't solve": 0
  };

  let totalRevisionsLogged = 0;
  let totalMinutesSpent = 0;

  problems.forEach(p => {
    if (p.firstSolveTime) totalMinutesSpent += p.firstSolveTime;
    if (p.revisionHistory && p.revisionHistory.length > 0) {
      p.revisionHistory.forEach(h => {
        if (h.performance && recallMap[h.performance] !== undefined) {
          recallMap[h.performance]++;
          totalRevisionsLogged++;
        }
        if (h.timeTaken) totalMinutesSpent += h.timeTaken;
      });
    }
  });

  const hoursSpent = (totalMinutesSpent / 60).toFixed(1);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
          <BrainCircuit className="w-6 h-6 text-cyan-400" />
          <span>DSA Spaced Repetition Analytics</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Deep analytics into memory retention, recall efficiency, and time investment
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Total Practice Time"
          value={`${hoursSpent} hrs`}
          subvalue={`${totalMinutesSpent} total minutes`}
          icon={Clock}
          colorScheme="cyan"
        />
        <StatCard
          title="Active Streak"
          value={`${overview.streak || 0} Days`}
          subvalue="Daily problem / revision consistency"
          icon={Flame}
          colorScheme="amber"
        />
        <StatCard
          title="Total Revisions"
          value={totalRevisionsLogged}
          subvalue="Completed spaced repetition rounds"
          icon={Zap}
          colorScheme="indigo"
        />
        <StatCard
          title="Mastery Rate"
          value={`${overview.totalProblems > 0 ? Math.round((overview.mastered / overview.totalProblems) * 100) : 0}%`}
          subvalue={`${overview.mastered || 0} problems fully mastered`}
          icon={Trophy}
          colorScheme="purple"
        />
      </div>

      {/* Weekly Review */}
      <WeeklyReviewCard weekly={weekly} streak={overview.streak || 0} />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DifficultyChart difficultyDistribution={difficultyDistribution} />

        {/* Memory Recall Distribution */}
        <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col justify-between">
          <div className="border-b border-slate-800 pb-3 mb-4">
            <h3 className="text-sm font-bold text-white tracking-wide flex items-center space-x-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>Memory Recall Performance</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Breakdown of recall difficulty across {totalRevisionsLogged} revision sessions
            </p>
          </div>

          <div className="space-y-3">
            {Object.entries(recallMap).map(([rating, count]) => {
              const pct = totalRevisionsLogged > 0 ? Math.round((count / totalRevisionsLogged) * 100) : 0;
              const barColors = {
                'Solved instantly': 'bg-emerald-400',
                'Solved independently': 'bg-cyan-400',
                'Solved with difficulty': 'bg-yellow-400',
                'Needed a hint': 'bg-amber-400',
                "Couldn't solve": 'bg-rose-500'
              };

              return (
                <div key={rating} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-200">{rating}</span>
                    <span className="font-mono text-slate-400">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColors[rating] || 'bg-cyan-400'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
