import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Calendar, CheckCircle2, ArrowLeft } from 'lucide-react';
import { addDays, format, parseISO } from 'date-fns';

const STRIVER_TOPICS = [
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

export default function AddProblem({ onAddProblem }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    problemName: '',
    topic: 'Arrays',
    problemLink: '',
    solvedDate: format(new Date(), 'yyyy-MM-dd'),
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Compute live preview
  let schedule = null;
  if (formData.solvedDate) {
    try {
      const base = parseISO(formData.solvedDate);
      schedule = {
        solved: format(base, 'd MMM yyyy'),
        rev1: format(addDays(base, 7), 'd MMM yyyy'),
        rev2: format(addDays(base, 10), 'd MMM yyyy'),
        rev3: format(addDays(base, 20), 'd MMM yyyy'),
        rev4: format(addDays(base, 30), 'd MMM yyyy')
      };
    } catch {
      schedule = null;
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.problemName.trim()) return;

    setIsSubmitting(true);
    try {
      await onAddProblem(formData);
      navigate('/');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Add Solved DSA Problem</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Enter the problem you solved today. Revisions will be scheduled automatically.
          </p>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="text-xs text-slate-400 hover:text-white flex items-center space-x-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>
      </div>

      {/* Form Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Problem Name */}
          <div>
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
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Striver Topic & Solved Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Striver Topic <span className="text-rose-400">*</span>
              </label>
              <select
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                {STRIVER_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Solved Date <span className="text-rose-400">*</span>
              </label>
              <input
                type="date"
                name="solvedDate"
                required
                value={formData.solvedDate}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Problem Link */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Problem Link (LeetCode / Coding Ninjas / GFG)
            </label>
            <input
              type="url"
              name="problemLink"
              value={formData.problemLink}
              onChange={handleChange}
              placeholder="https://leetcode.com/problems/two-sum/"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Notes & Key Approach
            </label>
            <textarea
              rows="3"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="e.g. Use HashMap to store complement -> index in O(N)."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono resize-none"
            />
          </div>

          {/* Automatic Revision Schedule Preview */}
          {schedule && (
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-cyan-400">
                Automatic Revision Schedule:
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2 rounded bg-slate-900 border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-500 font-medium">Revision 1 (+7d)</div>
                  <div className="font-mono text-white font-bold mt-0.5">{schedule.rev1}</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-500 font-medium">Revision 2 (+10d)</div>
                  <div className="font-mono text-white font-bold mt-0.5">{schedule.rev2}</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-500 font-medium">Revision 3 (+20d)</div>
                  <div className="font-mono text-white font-bold mt-0.5">{schedule.rev3}</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-500 font-medium">Revision 4 (+30d)</div>
                  <div className="font-mono text-white font-bold mt-0.5">{schedule.rev4}</div>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs shadow-sm transition active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isSubmitting ? 'Saving...' : 'Save Problem & Generate Revisions'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
