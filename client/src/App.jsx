import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import AttendanceTracker from './components/AttendanceTracker';
import AnalyticsDashboard from './components/AnalyticsDashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'students':
        return <StudentList />;
      case 'attendance':
        return <AttendanceTracker />;
      case 'analytics':
        return <AnalyticsDashboard />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div class="min-h-screen bg-gradient-to-b from-brand-50 via-white to-brand-50/20 text-slate-800 flex flex-col font-sans">
      {/* Dynamic Header Navbar Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Core View Area */}
      <main class="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div class="space-y-6">
          {renderActiveView()}
        </div>
      </main>

      {/* Polish footer panel */}
      <footer class="border-t border-slate-200/60 bg-white/40 py-6 mt-12 text-center text-xs font-medium text-slate-400">
        <div class="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Attendly Smart Systems. All rights reserved.</p>
          <div class="flex gap-4 text-slate-400">
            <span>Clean Architecture</span>
            <span>•</span>
            <span>SOLID Principles</span>
            <span>•</span>
            <span>Lightweight Stack</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
