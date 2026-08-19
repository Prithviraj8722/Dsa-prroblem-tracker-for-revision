import React, { useState } from 'react';
import { Search, Filter, Trash2, Eye, ExternalLink, CheckCircle2, Plus } from 'lucide-react';
import { formatDate } from '../utils/dateUtils';
import { Link } from 'react-router-dom';

const TOPICS = [
  "All",
  "Arrays",
  "Binary Search",
  "Strings",
  "Linked List",
  "Recursion",
  "Bit Manipulation",
  "Stack & Queue",
  "Sliding Window",
  "Heaps",
  "Greedy",
  "Binary Trees",
  "BST",
  "Graphs",
  "Dynamic Programming",
  "Tries"
];

export default function MyProblems({
  problems = [],
  onOpenDetails,
  onDeleteProblem,
  onMarkRevised
}) {
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');

  const filtered = problems.filter((p) => {
    if (selectedTopic !== 'All' && p.topic !== selectedTopic) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = p.problemName?.toLowerCase().includes(q);
      const matchNotes = p.notes?.toLowerCase().includes(q);
      if (!matchName && !matchNotes) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">My Problems</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Total {problems.length} problems stored in your Striver tracker
          </p>
        </div>

        <Link
          to="/add"
          className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Problem</span>
        </Link>
      </div>

      {/* Search & Topic Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problems..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <select
          value={selectedTopic}
          onChange={(e) => setSelectedTopic(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 sm:w-48"
        >
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t === 'All' ? 'All Topics' : t}
            </option>
          ))}
        </select>
      </div>

      {/* Simple Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 font-semibold border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Problem</th>
                <th className="py-3 px-4">Topic</th>
                <th className="py-3 px-4">Solved Date</th>
                <th className="py-3 px-4">Next Revision</th>
                <th className="py-3 px-4">Progress</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/40">
              {filtered.length > 0 ? (
                filtered.map((p) => {
                  const isCompleted = p.status === 'Completed';

                  return (
                    <tr key={p._id} className="hover:bg-slate-800/40 transition group">
                      {/* Problem Name */}
                      <td className="py-3 px-4">
                        <div
                          onClick={() => onOpenDetails(p._id)}
                          className="font-bold text-white hover:text-cyan-400 cursor-pointer"
                        >
                          {p.problemName}
                        </div>
                        {p.notes && (
                          <div className="text-[11px] text-slate-400 truncate max-w-xs mt-0.5">
                            {p.notes}
                          </div>
                        )}
                      </td>

                      {/* Topic */}
                      <td className="py-3 px-4 text-slate-300 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                          {p.topic}
                        </span>
                      </td>

                      {/* Solved Date */}
                      <td className="py-3 px-4 font-mono text-slate-400 whitespace-nowrap">
                        {formatDate(p.solvedDate, 'd MMM yyyy')}
                      </td>

                      {/* Next Revision */}
                      <td className="py-3 px-4 font-mono whitespace-nowrap">
                        {p.nextRevisionDate ? (
                          <span className="text-amber-300 font-semibold">
                            {formatDate(p.nextRevisionDate, 'd MMM')}
                          </span>
                        ) : (
                          <span className="text-slate-500">—</span>
                        )}
                      </td>

                      {/* Revision Progress */}
                      <td className="py-3 px-4 font-mono whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-cyan-400 font-bold">
                          {p.progressText}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                            isCompleted
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end space-x-1.5">
                          {/* Details */}
                          <button
                            onClick={() => onOpenDetails(p._id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                            title="View Revision Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {/* Problem Link */}
                          {p.problemLink && (
                            <a
                              href={p.problemLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition"
                              title="Open problem link"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}

                          {/* Delete */}
                          <button
                            onClick={() => onDeleteProblem(p._id)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition"
                            title="Delete problem"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-slate-500 text-xs">
                    No problems found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
