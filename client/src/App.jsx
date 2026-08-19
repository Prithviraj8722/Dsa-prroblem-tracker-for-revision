import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MyProblems from './pages/MyProblems';
import AddProblem from './pages/AddProblem';
import ProblemDetailsModal from './components/ProblemDetailsModal';
import {
  getDashboard,
  getProblems,
  getProblemById,
  createProblem,
  markRevision,
  deleteProblem,
  seedSampleData
} from './services/api';

export default function App() {
  const [dashboardData, setDashboardData] = useState(null);
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const loadData = useCallback(async () => {
    try {
      const [dashRes, probRes] = await Promise.all([
        getDashboard(),
        getProblems()
      ]);

      if (dashRes.data?.success) setDashboardData(dashRes.data.data);
      if (probRes.data?.success) setProblems(probRes.data.data);
    } catch (err) {
      console.error('Failed to load data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Open problem details modal
  const handleOpenDetails = async (id) => {
    try {
      const res = await getProblemById(id);
      if (res.data?.success) {
        setSelectedProblem(res.data.data);
      }
    } catch (err) {
      console.error('Failed to get problem details:', err);
    }
  };

  // Mark Revision completed
  const handleMarkRevised = async (id, revisionNumber) => {
    try {
      const res = await markRevision(id, revisionNumber);
      if (res.data?.success) {
        showToast(res.data.message || 'Revision marked complete!');
        if (selectedProblem && selectedProblem._id === id) {
          setSelectedProblem(res.data.data);
        }
        await loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Add Problem
  const handleAddProblem = async (formData) => {
    const res = await createProblem(formData);
    if (res.data?.success) {
      showToast('Problem saved & revisions scheduled!');
      await loadData();
    }
  };

  // Delete Problem
  const handleDeleteProblem = async (id) => {
    try {
      await deleteProblem(id);
      showToast('Problem deleted');
      if (selectedProblem?._id === id) setSelectedProblem(null);
      await loadData();
    } catch (err) {
      console.error(err);
    }
  };

  // Seed sample data
  const handleSeedSample = async () => {
    setLoading(true);
    try {
      await seedSampleData();
      showToast('Sample Striver problems loaded!');
      await loadData();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
        {/* Navigation */}
        <Navbar onSeedSample={handleSeedSample} />

        {/* Global Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 animate-in slide-in-from-bottom-3 fade-in duration-150">
            <div className="px-4 py-2.5 rounded-xl bg-cyan-950 border border-cyan-500 text-cyan-200 text-xs font-semibold shadow-lg">
              {toast}
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {loading && !dashboardData ? (
            <div className="py-20 text-center text-xs font-mono text-slate-500">
              Loading your DSA Revision Tracker...
            </div>
          ) : (
            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    data={dashboardData}
                    onMarkRevised={handleMarkRevised}
                    onOpenDetails={handleOpenDetails}
                  />
                }
              />
              <Route
                path="/problems"
                element={
                  <MyProblems
                    problems={problems}
                    onOpenDetails={handleOpenDetails}
                    onDeleteProblem={handleDeleteProblem}
                    onMarkRevised={handleMarkRevised}
                  />
                }
              />
              <Route
                path="/add"
                element={<AddProblem onAddProblem={handleAddProblem} />}
              />
            </Routes>
          )}
        </main>

        {/* Problem Details Modal */}
        <ProblemDetailsModal
          problem={selectedProblem}
          isOpen={Boolean(selectedProblem)}
          onClose={() => setSelectedProblem(null)}
          onMarkRevised={handleMarkRevised}
          onDelete={handleDeleteProblem}
        />
      </div>
    </Router>
  );
}
