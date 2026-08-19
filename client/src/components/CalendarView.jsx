import React, { useState, useEffect } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  X,
  ExternalLink
} from 'lucide-react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  addMonths,
  subMonths,
  isBefore,
  startOfDay
} from 'date-fns';
import { getDifficultyBadgeColor, getStatusBadge } from '../utils/dateUtils';
import { getCalendarRevisions } from '../services/api';

export default function CalendarView({ onOpenRevise, onOpenDetail }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarMap, setCalendarMap] = useState({});
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  useEffect(() => {
    fetchMonthData();
  }, [currentDate]);

  const fetchMonthData = async () => {
    setLoading(true);
    try {
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth() + 1;
      const res = await getCalendarRevisions({ year, month });
      if (res.data?.success) {
        setCalendarMap(res.data.data || {});
      }
    } catch (err) {
      console.error('Failed to fetch calendar data:', err);
    } finally {
      setLoading(false);
    }
  };

  const selectedKey = format(selectedDate, 'yyyy-MM-dd');
  const selectedDayData = calendarMap[selectedKey] || { scheduled: [], completed: [] };
  const today = startOfDay(new Date());

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-slate-800">
      {/* Calendar Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <CalendarIcon className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-wide">
              Spaced Repetition Calendar
            </h2>
            <p className="text-xs text-slate-400">
              Visual revision density & scheduled dates
            </p>
          </div>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setCurrentDate(subMonths(currentDate, 1))}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-bold font-mono text-white min-w-32 text-center">
            {format(currentDate, 'MMMM yyyy')}
          </span>
          <button
            onClick={() => setCurrentDate(addMonths(currentDate, 1))}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 mb-4 px-1">
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
          <span>Overdue</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span>Due Today</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span>Upcoming</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span>Completed</span>
        </div>
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {/* Day Header (Mon - Sun) */}
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
          <div key={day} className="text-center py-1.5 text-[11px] font-bold text-slate-500 uppercase">
            {day}
          </div>
        ))}

        {/* Days */}
        {days.map(day => {
          const key = format(day, 'yyyy-MM-dd');
          const data = calendarMap[key];
          const scheduledCount = data?.scheduled?.length || 0;
          const completedCount = data?.completed?.length || 0;
          const isSelected = isSameDay(day, selectedDate);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isCurrentDay = isToday(day);
          const dayStart = startOfDay(day);
          const isPast = isBefore(dayStart, today);

          let badgeColor = 'bg-slate-800 text-slate-400';
          if (scheduledCount > 0) {
            if (isPast) badgeColor = 'bg-rose-500/20 text-rose-300 border border-rose-500/40';
            else if (isCurrentDay) badgeColor = 'bg-amber-500/20 text-amber-300 border border-amber-500/40';
            else badgeColor = 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40';
          } else if (completedCount > 0) {
            badgeColor = 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40';
          }

          return (
            <div
              key={key}
              onClick={() => setSelectedDate(day)}
              className={`min-h-20 sm:min-h-24 p-2 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-cyan-400 bg-cyan-950/30 ring-1 ring-cyan-400 shadow-md'
                  : isCurrentDay
                  ? 'border-amber-500/40 bg-amber-950/10'
                  : isCurrentMonth
                  ? 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                  : 'border-slate-900 bg-slate-950/20 text-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-mono font-bold ${
                    isCurrentDay
                      ? 'px-1.5 py-0.5 rounded bg-amber-400 text-black'
                      : isCurrentMonth
                      ? 'text-slate-300'
                      : 'text-slate-600'
                  }`}
                >
                  {format(day, 'd')}
                </span>
                {completedCount > 0 && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" title={`${completedCount} revised`} />
                )}
              </div>

              {/* Revision Count Badge */}
              {scheduledCount > 0 && (
                <div className="mt-2">
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md block text-center truncate ${badgeColor}`}>
                    {scheduledCount} due
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Date Inspector Panel */}
      <div className="mt-6 pt-5 border-t border-slate-800">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>Revisions for {format(selectedDate, 'EEEE, dd MMMM yyyy')}</span>
          </h3>
          <span className="text-xs font-mono text-slate-400">
            {selectedDayData.scheduled.length} Scheduled • {selectedDayData.completed.length} Completed
          </span>
        </div>

        {selectedDayData.scheduled.length > 0 || selectedDayData.completed.length > 0 ? (
          <div className="space-y-2">
            {/* Scheduled Problems */}
            {selectedDayData.scheduled.map(prob => (
              <div
                key={prob._id || prob.id}
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  {prob.leetcodeNumber && (
                    <span className="font-mono text-[11px] font-bold text-cyan-400">
                      #{prob.leetcodeNumber}
                    </span>
                  )}
                  <span
                    onClick={() => onOpenDetail(prob)}
                    className="font-bold text-white hover:text-cyan-400 cursor-pointer truncate"
                  >
                    {prob.problemName}
                  </span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${getDifficultyBadgeColor(prob.difficulty)}`}>
                    {prob.difficulty}
                  </span>
                  <span className="text-slate-400 hidden sm:inline">{prob.category}</span>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={() => onOpenRevise(prob)}
                    className="flex items-center space-x-1 px-3 py-1 rounded-lg bg-cyan-500 text-black font-bold text-xs hover:bg-cyan-400 transition shadow-sm"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Revise</span>
                  </button>
                </div>
              </div>
            ))}

            {/* Completed Revisions */}
            {selectedDayData.completed.map((comp, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span
                    onClick={() => onOpenDetail(comp.problem)}
                    className="font-bold text-white hover:text-emerald-300 cursor-pointer truncate"
                  >
                    {comp.problem.problemName}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {comp.history.performance}
                  </span>
                </div>
                <span className="font-mono text-slate-400 text-[11px] shrink-0">
                  {comp.history.timeTaken}m taken
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800 text-center text-xs text-slate-500">
            No revisions scheduled or completed on this date.
          </div>
        )}
      </div>
    </div>
  );
}
