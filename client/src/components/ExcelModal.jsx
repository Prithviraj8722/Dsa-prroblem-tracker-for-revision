import React, { useState } from 'react';
import {
  X,
  UploadCloud,
  FileSpreadsheet,
  Download,
  CheckCircle2,
  AlertTriangle,
  FileText
} from 'lucide-react';
import { previewExcel, importExcel, getExcelExportUrl } from '../services/api';

export default function ExcelModal({ isOpen, onClose, onImportSuccess }) {
  if (!isOpen) return null;

  const [file, setFile] = useState(null);
  const [previewData, setPreviewData] = useState(null);
  const [importMode, setImportMode] = useState('merge'); // 'merge' or 'replace'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const handleFileChange = async (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('file', selected);
      const res = await previewExcel(formData);
      if (res.data?.success) {
        setPreviewData(res.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to parse Excel file');
      setPreviewData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCommitImport = async () => {
    if (!previewData || !previewData.data) return;

    setLoading(true);
    setError(null);
    try {
      const res = await importExcel({
        problems: previewData.data,
        mode: importMode
      });
      if (res.data?.success) {
        setSuccessMsg(res.data.message);
        setTimeout(() => {
          onImportSuccess();
          onClose();
        }, 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Import failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Excel / CSV Import & Export</h2>
              <p className="text-xs text-slate-400">Sync with your NeetCode spreadsheet</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Export Action Card */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Export Current Tracker
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Download full dataset with revision schedules and notes as .xlsx
              </p>
            </div>
            <a
              href={getExcelExportUrl()}
              download
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/30 text-xs font-bold transition"
            >
              <Download className="w-4 h-4" />
              <span>Export .XLSX</span>
            </a>
          </div>

          {/* Import Drag & Drop Zone */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Upload Spreadsheet (.xlsx, .xls, .csv)
            </label>
            <div className="border-2 border-dashed border-slate-700 hover:border-cyan-500/50 rounded-2xl p-6 text-center transition bg-slate-950/40 relative">
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <div className="flex flex-col items-center">
                <UploadCloud className="w-8 h-8 text-cyan-400 mb-2" />
                <span className="text-xs font-semibold text-white">
                  {file ? file.name : 'Click or Drag & Drop Excel file here'}
                </span>
                <span className="text-[11px] text-slate-500 mt-1">
                  Supports Category, Problem, LeetCode #, Difficulty, First Solved, Notes
                </span>
              </div>
            </div>
          </div>

          {/* Error / Success feedback */}
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Preview Table */}
          {previewData && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white">
                  Detected {previewData.totalRows} Problems (Previewing first 5)
                </span>
                <div className="flex items-center space-x-2">
                  <label className="text-slate-400 font-medium">Mode:</label>
                  <select
                    value={importMode}
                    onChange={(e) => setImportMode(e.target.value)}
                    className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                  >
                    <option value="merge">Merge & Preserve Progress</option>
                    <option value="replace">Replace All</option>
                  </select>
                </div>
              </div>

              <div className="max-h-48 overflow-y-auto rounded-xl border border-slate-800 text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-950 text-slate-400 font-semibold sticky top-0">
                    <tr>
                      <th className="py-2 px-3">#</th>
                      <th className="py-2 px-3">Problem</th>
                      <th className="py-2 px-3">Category</th>
                      <th className="py-2 px-3">Difficulty</th>
                      <th className="py-2 px-3">First Solved</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-900/60">
                    {previewData.sample.slice(0, 5).map((row, idx) => (
                      <tr key={idx} className="text-slate-300">
                        <td className="py-1.5 px-3 font-mono">{row.leetcodeNumber || idx + 1}</td>
                        <td className="py-1.5 px-3 font-semibold text-white">{row.problemName}</td>
                        <td className="py-1.5 px-3 text-slate-400">{row.category}</td>
                        <td className="py-1.5 px-3">{row.difficulty}</td>
                        <td className="py-1.5 px-3 font-mono text-slate-400">
                          {row.firstSolvedDate ? new Date(row.firstSolvedDate).toISOString().split('T')[0] : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            {previewData && (
              <button
                onClick={handleCommitImport}
                disabled={loading}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/25 transition-all active:scale-95 disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{loading ? 'Importing...' : 'Commit Import'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
