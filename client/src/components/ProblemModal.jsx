import React, { useState, useEffect } from 'react';
import { X, Plus, Calendar, Save, Sparkles, CheckCircle2 } from 'lucide-react';
import { addDays, format, parseISO } from 'date-fns';

const CATEGORIES = [
  "Arrays & Hashing",
  "Two Pointers",
  "Sliding Window",
  "Stack",
  "Binary Search",
  "Linked List",
  "Trees",
  "Tries",
  "Heap / Priority Queue",
  "Backtracking",
  "Graphs",
  "Advanced Graphs",
  "1-D Dynamic Programming",
  "2-D Dynamic Programming",
  "Greedy",
  "Intervals",
  "Math & Geometry",
  "Bit Manipulation"
];

export default function ProblemModal({ isOpen, onClose, onSave, problemToEdit }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    problemName: '',
    leetcodeNumber: '',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    pattern: '',
    firstSolvedDate: format(new Date(), 'yyyy-MM-dd'),
    firstSolveTime: 20,
    notes: '',
    solutionLink: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (problemToEdit) {
      setFormData({
        problemName: problemToEdit.problemName || '',
        leetcodeNumber: problemToEdit.leetcodeNumber || '',
        category: problemToEdit.category || 'Arrays & Hashing',
        difficulty: problemToEdit.difficulty || 'Medium',
        pattern: problemToEdit.pattern || '',
        firstSolvedDate: problemToEdit.firstSolvedDate
          ? format(new Date(problemToEdit.firstSolvedDate), 'yyyy-MM-dd')
          : '',
        firstSolveTime: problemToEdit.firstSolveTime || 20,
        notes: problemToEdit.notes || '',
        solutionLink: problemToEdit.solutionLink || ''
      });
    } else {
      setFormData({
        problemName: '',
        leetcodeNumber: '',
        category: 'Arrays & Hashing',
        difficulty: 'Medium',
        pattern: '',
        firstSolvedDate: format(new Date(), 'yyyy-MM-dd'),
        firstSolveTime: 20,
        notes: '',
        solutionLink: ''
      });
    }
  }, [problemToEdit, isOpen]);

  // Schedule preview calculation
  let schedulePreview = null;
  if (formData.firstSolvedDate) {
    try {
      const base = parseISO(formData.firstSolvedDate);
      const rev1 = addDays(base, 1);
      const rev2 = addDays(rev1, 3);
      const rev3 = addDays(rev2, 7);
      const rev4 = addDays(rev3, 14);
      const mastery = addDays(rev4, 30);
      schedulePreview = {
        base: format(base, 'dd MMM yyyy'),
        rev1: format(rev1, 'dd MMM yyyy'),
        rev2: format(rev2, 'dd MMM yyyy'),
        rev3: format(rev3, 'dd MMM yyyy'),
        rev4: format(rev4, 'dd MMM yyyy'),
        mastery: format(mastery, 'dd MMM yyyy')
      };
    } catch {
      schedulePreview = null;
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.problemName.trim()) return;

    setIsSubmitting(true);
    try {
      await onSave(formData, problemToEdit?._id || problemToEdit?.id);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              {problemToEdit ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </div>
            <h2 className="text-lg font-bold text-white">
              {problemToEdit ? 'Edit DSA Problem' : 'Add New DSA Problem'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Problem Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                name="problemName"
                required
                value={formData.problemName}
                onChange={handleChange}
                placeholder="e.g. Two Sum"
                className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">LeetCode #</label>
              <input
                type="number"
                name="leetcodeNumber"
                value={formData.leetcodeNumber}
                onChange={handleChange}
                placeholder="1"
                className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Difficulty</label>
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Pattern / Technique</label>
              <input
                type="text"
                name="pattern"
                value={formData.pattern}
                onChange={handleChange}
                placeholder="e.g. Hash Map, Two Pointers, Monotonic Stack"
                className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">LeetCode URL</label>
              <input
                type="url"
                name="solutionLink"
                value={formData.solutionLink}
                onChange={handleChange}
                placeholder="https://leetcode.com/problems/..."
                className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* First Solved Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">First Solved Date</label>
              <input
                type="date"
                name="firstSolvedDate"
                value={formData.firstSolvedDate}
                onChange={handleChange}
                className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Solve Time (Minutes)</label>
              <input
                type="number"
                min="1"
                name="firstSolveTime"
                value={formData.firstSolveTime}
                onChange={handleChange}
                className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>
          </div>

          {/* Dynamic Schedule Preview */}
          {schedulePreview && (
            <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-cyan-300 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Automatic Spaced Repetition Schedule</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-[10px]">
                <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-500 font-medium">Solved</div>
                  <div className="text-cyan-300 font-mono font-semibold mt-0.5">{schedulePreview.base}</div>
                </div>
                <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                  <div className="text-amber-400 font-medium">Rev 1 (+1d)</div>
                  <div className="text-slate-200 font-mono font-semibold mt-0.5">{schedulePreview.rev1}</div>
                </div>
                <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                  <div className="text-amber-400 font-medium">Rev 2 (+3d)</div>
                  <div className="text-slate-200 font-mono font-semibold mt-0.5">{schedulePreview.rev2}</div>
                </div>
                <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                  <div className="text-indigo-400 font-medium">Rev 3 (+7d)</div>
                  <div className="text-slate-200 font-mono font-semibold mt-0.5">{schedulePreview.rev3}</div>
                </div>
                <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                  <div className="text-indigo-400 font-medium">Rev 4 (+14d)</div>
                  <div className="text-slate-200 font-mono font-semibold mt-0.5">{schedulePreview.rev4}</div>
                </div>
                <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                  <div className="text-purple-400 font-medium">Mastery (+30d)</div>
                  <div className="text-slate-200 font-mono font-semibold mt-0.5">{schedulePreview.mastery}</div>
                </div>
              </div>
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Key Approach & Notes</label>
            <textarea
              rows="3"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="e.g. Key idea: Map complement -> index; Time complexity O(N)..."
              className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono resize-none"
            />
          </div>

          {/* Actions */}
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
              className="flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all active:scale-95 disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{problemToEdit ? 'Save Changes' : 'Create & Schedule'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
