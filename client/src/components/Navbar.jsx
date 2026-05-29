import React from 'react';
import { GraduationCap, LayoutDashboard, Users, CalendarCheck, BarChart3 } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <nav class="sticky top-0 z-50 w-full glass-panel border-b border-brand-100 bg-white/70 backdrop-blur-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          {/* Logo Brand Brand */}
          <div class="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div class="bg-gradient-to-tr from-brand-600 to-brand-400 p-2.5 rounded-xl text-white shadow-md shadow-brand-500/10">
              <GraduationCap class="h-6 w-6" />
            </div>
            <div>
              <span class="text-xl font-bold tracking-tight bg-gradient-to-r from-brand-800 to-brand-500 bg-clip-text text-transparent">
                Attendly
              </span>
              <span class="text-[10px] block font-medium uppercase tracking-widest text-brand-500 -mt-1">
                Smart Tracker
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div class="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  class={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20 scale-[1.02]'
                      : 'text-slate-600 hover:text-brand-600 hover:bg-brand-50'
                  }`}
                >
                  <Icon class="h-4 w-4" />
                  <span class="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
