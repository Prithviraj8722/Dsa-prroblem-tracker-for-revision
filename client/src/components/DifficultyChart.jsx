import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Award, CheckCircle2 } from 'lucide-react';

const COLORS = {
  Easy: '#10b981',    // Emerald
  Medium: '#f59e0b',  // Amber
  Hard: '#f43f5e'     // Rose
};

export default function DifficultyChart({ difficultyDistribution = [] }) {
  const chartData = difficultyDistribution.map(d => ({
    name: d.difficulty,
    value: d.solved || 0,
    total: d.total || 0,
    percentage: d.percentage || 0
  }));

  const totalSolved = difficultyDistribution.reduce((acc, d) => acc + (d.solved || 0), 0);
  const totalProblems = difficultyDistribution.reduce((acc, d) => acc + (d.total || 0), 0);

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-slate-800 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <Award className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-bold text-white tracking-wide">Difficulty Breakdown</h3>
        </div>
        <span className="text-xs font-mono text-slate-400">
          {totalSolved} / {totalProblems} Solved
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        {/* Donut Chart */}
        <div className="h-44 relative flex items-center justify-center">
          {totalSolved > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={COLORS[entry.name] || '#06b6d4'} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '8px',
                    fontSize: '11px',
                    color: '#fff'
                  }}
                  formatter={(value, name, props) => [`${value} solved (${props.payload.percentage}%)`, name]}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-xs text-slate-500 text-center">
              Solve problems to see distribution chart
            </div>
          )}

          {totalSolved > 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-extrabold font-mono text-white">{totalSolved}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Solved</span>
            </div>
          )}
        </div>

        {/* Breakdown Badges */}
        <div className="space-y-2.5">
          {difficultyDistribution.map((item) => {
            const color = COLORS[item.difficulty] || '#06b6d4';
            return (
              <div
                key={item.difficulty}
                className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <div className="flex items-center space-x-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <span className="font-bold text-white">{item.difficulty}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 font-mono">
                    <span className="text-white font-bold">{item.solved}</span>
                    <span className="text-slate-500">/ {item.total}</span>
                    <span className="text-[11px] text-slate-400">({item.percentage}%)</span>
                  </div>
                </div>

                <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: color
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
