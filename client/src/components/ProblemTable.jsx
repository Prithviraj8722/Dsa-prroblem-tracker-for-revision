import React, { useState } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  Play,
  CheckCircle,
  ExternalLink,
  Edit2,
  Trash2,
  Eye,
  RotateCcw,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import {
  getDifficultyBadgeColor,
  getStatusBadge,
  formatDate,
  getRelativeRevisionLabel
} from '../utils/dateUtils';

export default function ProblemTable({
  problems = [],
  categories = [],
  onOpenDetail,
  onOpenRevise,
  onOpenEdit,
  onOpenSolve,
  onDelete,
  onReset
}) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortBy, setSortBy] = useState('nextRevisionDate');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 20;

  // Filter problems locally
  const filteredProblems = problems.filter(p => {
    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = p.problemName?.toLowerCase().includes(q);
      const matchPattern = p.pattern?.toLowerCase().includes(q);
      const matchCategory = p.category?.toLowerCase().includes(q);
      const matchNumber = p.leetcodeNumber && p.leetcodeNumber.toString().includes(q);
      if (!matchName && !matchPattern && !matchCategory && !matchNumber) return false;
    }

    // Category
    if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;

    // Difficulty
    if (selectedDifficulty !== 'All' && p.difficulty !== selectedDifficulty) return false;

    // Status
    const dynamicStatus = p.dynamicStatus || p.status;
    if (selectedStatus !== 'All') {
      if (selectedStatus === 'Due Today' && dynamicStatus !== 'Revision Due') return false;
      if (selectedStatus === 'Overdue' && dynamicStatus !== 'Overdue') return false;
      if (selectedStatus === 'Mastered' && dynamicStatus !== 'Mastered' && p.status !== 'Mastered') return false;
      if (selectedStatus === 'In Progress' && dynamicStatus !== 'In Progress') return false;
      if (selectedStatus === 'Solved' && !p.firstSolvedDate) return false;
      if (selectedStatus === 'Not Started' && p.firstSolvedDate) return false;
    }

    return true;
  });

  // Sort problems locally
  const sortedProblems = [...filteredProblems].sort((a, b) => {
    const order = sortOrder === 'desc' ? -1 : 1;
    if (sortBy === 'leetcodeNumber') {
      return ((a.leetcodeNumber || 0) - (b.leetcodeNumber || 0)) * order;
    }
    if (sortBy === 'problemName') {
      return a.problemName.localeCompare(b.problemName) * order;
    }
    if (sortBy === 'difficulty') {
      const weight = { Easy: 1, Medium: 2, Hard: 3 };
      return ((weight[a.difficulty] || 0) - (weight[b.difficulty] || 0)) * order;
    }
    if (sortBy === 'nextRevisionDate') {
      const dateA = a.nextRevisionDate ? new Date(a.nextRevisionDate).getTime() : Infinity;
      const dateB = b.nextRevisionDate ? new Date(b.nextRevisionDate).getTime() : Infinity;
      return (dateA - dateB) * order;
    }
    if (sortBy === 'firstSolvedDate') {
      const dateA = a.firstSolvedDate ? new Date(a.firstSolvedDate).getTime() : 0;
      const dateB = b.firstSolvedDate ? new Date(b.firstSolvedDate).getTime() : 0;
      return (dateA - dateB) * order;
    }
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedProblems.length / pageSize) || 1;
  const paginatedProblems = sortedProblems.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-slate-800">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-5 border-b border-slate-800">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search problems, #number, pattern..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Category */}
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="All">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* Difficulty */}
          <select
            value={selectedDifficulty}
            onChange={(e) => {
              setSelectedDifficulty(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          {/* Status */}
          <select
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="All">All Statuses</option>
            <option value="Due Today">Due Today</option>
            <option value="Overdue">Overdue</option>
            <option value="In Progress">In Progress</option>
            <option value="Solved">Solved</option>
            <option value="Mastered">Mastered</option>
            <option value="Not Started">Not Started</option>
          </select>

          {/* Reset Filters */}
          {(search || selectedCategory !== 'All' || selectedDifficulty !== 'All' || selectedStatus !== 'All') && (
            <button
              onClick={() => {
                setSearch('');
                setSelectedCategory('All');
                setSelectedDifficulty('All');
                setSelectedStatus('All');
                setCurrentPage(1);
              }}
              className="px-2.5 py-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition"
              title="Reset Filters"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Results Count Banner */}
      <div className="flex items-center justify-between py-3 text-xs text-slate-400">
        <span>
          Showing <strong className="text-white">{paginatedProblems.length}</strong> of{' '}
          <strong className="text-white">{filteredProblems.length}</strong> problems
        </span>
      </div>

      {/* Problems Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950/90 text-slate-400 font-semibold border-b border-slate-800 select-none">
            <tr>
              <th
                onClick={() => toggleSort('leetcodeNumber')}
                className="py-3 px-3.5 cursor-pointer hover:text-white transition"
              >
                <div className="flex items-center space-x-1">
                  <span>#</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th
                onClick={() => toggleSort('problemName')}
                className="py-3 px-3.5 cursor-pointer hover:text-white transition"
              >
                <div className="flex items-center space-x-1">
                  <span>Problem</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-3 px-3.5">Category</th>
              <th
                onClick={() => toggleSort('difficulty')}
                className="py-3 px-3.5 cursor-pointer hover:text-white transition"
              >
                <div className="flex items-center space-x-1">
                  <span>Difficulty</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th
                onClick={() => toggleSort('firstSolvedDate')}
                className="py-3 px-3.5 cursor-pointer hover:text-white transition"
              >
                <div className="flex items-center space-x-1">
                  <span>Solved</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th
                onClick={() => toggleSort('nextRevisionDate')}
                className="py-3 px-3.5 cursor-pointer hover:text-white transition"
              >
                <div className="flex items-center space-x-1">
                  <span>Next Revision</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-3 px-3.5">Status</th>
              <th className="py-3 px-3.5 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-800/80 bg-slate-900/30">
            {paginatedProblems.length > 0 ? (
              paginatedProblems.map((p) => {
                const dynamicStatus = p.dynamicStatus || p.status;
                const statusBadge = getStatusBadge(dynamicStatus);
                const relInfo = getRelativeRevisionLabel(p.nextRevisionDate);
                const isDueOrOverdue = dynamicStatus === 'Revision Due' || dynamicStatus === 'Overdue';

                return (
                  <tr
                    key={p._id || p.id}
                    className="hover:bg-slate-800/30 transition group"
                  >
                    {/* # */}
                    <td className="py-3 px-3.5 font-mono text-slate-400">
                      {p.leetcodeNumber ? `#${p.leetcodeNumber}` : '—'}
                    </td>

                    {/* Problem Name & Pattern */}
                    <td className="py-3 px-3.5 max-w-xs">
                      <div
                        onClick={() => onOpenDetail(p)}
                        className="font-bold text-white group-hover:text-cyan-400 transition cursor-pointer truncate"
                      >
                        {p.problemName}
                      </div>
                      {p.pattern && (
                        <div className="text-[11px] font-mono text-slate-400 truncate">
                          {p.pattern}
                        </div>
                      )}
                    </td>

                    {/* Category */}
                    <td className="py-3 px-3.5 text-slate-300 whitespace-nowrap">
                      {p.category}
                    </td>

                    {/* Difficulty */}
                    <td className="py-3 px-3.5 whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded font-semibold text-[11px] ${getDifficultyBadgeColor(p.difficulty)}`}>
                        {p.difficulty}
                      </span>
                    </td>

                    {/* Solved Date */}
                    <td className="py-3 px-3.5 font-mono text-slate-400 whitespace-nowrap">
                      {p.firstSolvedDate ? formatDate(p.firstSolvedDate, 'dd MMM yy') : '—'}
                    </td>

                    {/* Next Revision */}
                    <td className="py-3 px-3.5 whitespace-nowrap">
                      {p.nextRevisionDate ? (
                        <div>
                          <div className="font-mono text-slate-200">
                            {formatDate(p.nextRevisionDate, 'dd MMM yy')}
                          </div>
                          <div
                            className={`text-[10px] font-medium ${
                              relInfo.type === 'overdue'
                                ? 'text-rose-400'
                                : relInfo.type === 'due'
                                ? 'text-amber-300 font-semibold'
                                : 'text-slate-400'
                            }`}
                          >
                            {relInfo.text}
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-600">—</span>
                      )}
                    </td>

                    {/* Status Badge */}
                    <td className="py-3 px-3.5 whitespace-nowrap">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${statusBadge.classes}`}>
                        {statusBadge.label}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-3.5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-1.5">
                        {/* If not started: Solve Button */}
                        {!p.firstSolvedDate ? (
                          <button
                            onClick={() => onOpenSolve(p)}
                            className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-blue-500/20 hover:bg-blue-500 text-blue-300 hover:text-white border border-blue-500/30 text-[11px] font-semibold transition"
                            title="Mark Problem Solved & Schedule Revisions"
                          >
                            <CheckCircle className="w-3 h-3" />
                            <span>Solve</span>
                          </button>
                        ) : isDueOrOverdue ? (
                          /* If Due/Overdue: Quick Revise */
                          <button
                            onClick={() => onOpenRevise(p)}
                            className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-black border border-cyan-500/40 text-[11px] font-bold transition shadow-sm"
                            title="Start Spaced Revision"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>Revise</span>
                          </button>
                        ) : p.status === 'Mastered' ? (
                          /* If Mastered: Review Again */
                          <button
                            onClick={() => onReset(p._id || p.id)}
                            className="p-1 rounded-lg bg-purple-500/15 text-purple-300 hover:bg-purple-500 hover:text-black transition"
                            title="Review Again (Reset Mastery)"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          /* In Progress: Revise early */
                          <button
                            onClick={() => onOpenRevise(p)}
                            className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-cyan-300 hover:bg-slate-700 transition"
                            title="Revise Problem"
                          >
                            <Play className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* View Details */}
                        <button
                          onClick={() => onOpenDetail(p)}
                          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        {/* Edit */}
                        <button
                          onClick={() => onOpenEdit(p)}
                          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        {/* External LeetCode */}
                        {p.solutionLink && (
                          <a
                            href={p.solutionLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition"
                            title="Open on LeetCode"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="8" className="py-10 text-center text-slate-500 text-xs">
                  No problems matched your search or filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
          <span className="text-slate-400">
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-white disabled:opacity-30 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-white disabled:opacity-30 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
