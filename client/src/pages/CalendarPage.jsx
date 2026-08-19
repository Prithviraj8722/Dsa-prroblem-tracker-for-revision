import React from 'react';
import CalendarView from '../components/CalendarView';
import { Calendar as CalendarIcon } from 'lucide-react';

export default function CalendarPage({ onOpenRevise, onOpenDetail }) {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
          <CalendarIcon className="w-6 h-6 text-cyan-400" />
          <span>Spaced Repetition Schedule</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Calendar view of upcoming and completed DSA revision sessions
        </p>
      </div>

      <CalendarView onOpenRevise={onOpenRevise} onOpenDetail={onOpenDetail} />
    </div>
  );
}
