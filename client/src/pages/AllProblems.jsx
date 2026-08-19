import React from 'react';
import ProblemTable from '../components/ProblemTable';
import { ListFilter, Plus, FileSpreadsheet } from 'lucide-react';

export default function AllProblems({
  problems = [],
  categories = [],
  onOpenDetail,
  onOpenRevise,
  onOpenEdit,
  onOpenSolve,
  onDelete,
  onReset,
  onOpenAdd,
  onOpenExcel
}) {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <ListFilter className="w-6 h-6 text-cyan-400" />
            <span>NeetCode 150 & Problem Directory</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Search, filter by topic or difficulty, and manage your spaced repetition queue
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenExcel}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Excel Sync</span>
          </button>

          <button
            onClick={onOpenAdd}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/25 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom Problem</span>
          </button>
        </div>
      </div>

      <ProblemTable
        problems={problems}
        categories={categories}
        onOpenDetail={onOpenDetail}
        onOpenRevise={onOpenRevise}
        onOpenEdit={onOpenEdit}
        onOpenSolve={onOpenSolve}
        onDelete={onDelete}
        onReset={onReset}
      />
    </div>
  );
}
