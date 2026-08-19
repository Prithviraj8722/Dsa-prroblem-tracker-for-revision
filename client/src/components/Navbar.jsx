import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Plus, ListFilter, Home, Sparkles, Download } from 'lucide-react';
import { getExcelExportUrl } from '../services/api';

export default function Navbar({ onSeedSample }) {
  const location = useLocation();

  const links = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/problems', label: 'My Problems', icon: ListFilter },
    { path: '/add', label: '+ Add Problem', icon: Plus }
  ];

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-800 bg-[#090d16]/95 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center text-black font-extrabold text-base shadow-sm">
              D
            </div>
            <div>
              <span className="font-bold text-white tracking-tight text-base">DSA Revision Tracker</span>
              <span className="hidden sm:inline-block ml-2 text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                Striver Sheet
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center space-x-1">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    isActive
                      ? 'bg-cyan-500 text-black shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}

            {/* Quick Sample Button */}
            <button
              onClick={onSeedSample}
              className="ml-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 flex items-center space-x-1 transition"
              title="Load Striver sample problems"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Load Sample</span>
            </button>

            {/* Excel Export */}
            <a
              href={getExcelExportUrl()}
              download
              className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition"
              title="Export to Excel"
            >
              <Download className="w-4 h-4" />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
