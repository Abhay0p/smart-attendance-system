import React, { useState, useEffect } from 'react';
import { studentService, attendanceService } from '../services/api';
import { Users, ClipboardCheck, Award, AlertTriangle, ArrowRight, UserPlus, CalendarDays, LineChart } from 'lucide-react';

export default function Dashboard({ setActiveTab }) {
  const [stats, setStats] = useState({
    totalStudents: 0,
    overallPercentage: 100,
    logsCount: 0,
    lowAttendance: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const response = await attendanceService.getAnalytics();
        if (response.success) {
          const { totalStudents, aggregateStats, logsCount, lowAttendance } = response.data;
          setStats({
            totalStudents,
            overallPercentage: aggregateStats.overallPercentage,
            logsCount,
            lowAttendance: lowAttendance.filter(s => s.percentage < 75) // Alert if < 75%
          });
        }
      } catch (err) {
        console.error('Failed to load dashboard statistics', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const todayStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  if (loading) {
    return (
      <div class="flex items-center justify-center min-h-[60vh]">
        <div class="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  return (
    <div class="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div class="relative overflow-hidden rounded-3xl animated-bg text-white p-8 sm:p-10 shadow-xl shadow-brand-500/10">
        <div class="absolute -right-10 -bottom-10 opacity-10">
          <ClipboardCheck class="h-60 w-60" />
        </div>
        <div class="relative z-10 space-y-2">
          <span class="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
            Control Panel
          </span>
          <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Welcome Back, Instructor
          </h1>
          <p class="text-brand-100 text-sm sm:text-base font-medium">
            {todayStr}
          </p>
        </div>
      </div>

      {/* Numerical Stats Grid */}
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div class="glass-panel p-6 rounded-2xl flex items-center gap-5 hover-scale">
          <div class="p-4 bg-brand-50 text-brand-600 rounded-xl">
            <Users class="h-6 w-6" />
          </div>
          <div>
            <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Total Students</span>
            <span class="text-2xl font-bold text-slate-800">{stats.totalStudents}</span>
          </div>
        </div>

        <div class="glass-panel p-6 rounded-2xl flex items-center gap-5 hover-scale">
          <div class="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
            <Award class="h-6 w-6" />
          </div>
          <div>
            <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Average Attendance</span>
            <span class="text-2xl font-bold text-slate-800">{stats.overallPercentage}%</span>
          </div>
        </div>

        <div class="glass-panel p-6 rounded-2xl flex items-center gap-5 hover-scale">
          <div class="p-4 bg-blue-50 text-blue-600 rounded-xl">
            <ClipboardCheck class="h-6 w-6" />
          </div>
          <div>
            <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Classes Tracked</span>
            <span class="text-2xl font-bold text-slate-800">{stats.logsCount}</span>
          </div>
        </div>
      </div>

      {/* Middle Grid - Actions & Alerts */}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Quick Actions Panel */}
        <div class="glass-panel p-6 rounded-2xl space-y-4">
          <h2 class="text-lg font-bold text-slate-800">Quick Operations</h2>
          <p class="text-slate-500 text-sm">Jump straight to administrative actions to manage classes.</p>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <button 
              onClick={() => setActiveTab('attendance')}
              class="flex items-center justify-between p-4 bg-brand-50 hover:bg-brand-100 border border-brand-100 rounded-xl transition-all group text-left"
            >
              <div class="flex items-center gap-3">
                <CalendarDays class="h-5 w-5 text-brand-600" />
                <div>
                  <span class="font-semibold text-slate-800 text-sm block">Mark Attendance</span>
                  <span class="text-[10px] text-slate-500">Record daily check-ins</span>
                </div>
              </div>
              <ArrowRight class="h-4 w-4 text-brand-600 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all" />
            </button>

            <button 
              onClick={() => setActiveTab('students')}
              class="flex items-center justify-between p-4 bg-brand-50 hover:bg-brand-100 border border-brand-100 rounded-xl transition-all group text-left"
            >
              <div class="flex items-center gap-3">
                <UserPlus class="h-5 w-5 text-brand-600" />
                <div>
                  <span class="font-semibold text-slate-800 text-sm block">Add Student</span>
                  <span class="text-[10px] text-slate-500">Register new student record</span>
                </div>
              </div>
              <ArrowRight class="h-4 w-4 text-brand-600 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all" />
            </button>

            <button 
              onClick={() => setActiveTab('analytics')}
              class="flex items-center justify-between p-4 bg-brand-50 hover:bg-brand-100 border border-brand-100 rounded-xl transition-all group text-left"
            >
              <div class="flex items-center gap-3">
                <LineChart class="h-5 w-5 text-brand-600" />
                <div>
                  <span class="font-semibold text-slate-800 text-sm block">Analytics Charts</span>
                  <span class="text-[10px] text-slate-500">Review class stats</span>
                </div>
              </div>
              <ArrowRight class="h-4 w-4 text-brand-600 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all" />
            </button>
          </div>
        </div>

        {/* Dynamic Critical Warnings */}
        <div class="glass-panel p-6 rounded-2xl space-y-4">
          <div class="flex items-center gap-2">
            <AlertTriangle class="h-5 w-5 text-amber-500" />
            <h2 class="text-lg font-bold text-slate-800">Critical Attendance Alerts</h2>
          </div>
          <p class="text-slate-500 text-sm">Students whose overall logged average falls below the required 75% threshold.</p>
          
          <div class="space-y-3 max-h-[180px] overflow-y-auto pr-1 pt-1">
            {stats.lowAttendance.length === 0 ? (
              <div class="flex flex-col items-center justify-center p-6 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                <Award class="h-8 w-8 text-emerald-500 mb-2" />
                <p class="text-sm font-semibold text-slate-700">Perfect Standing!</p>
                <p class="text-xs text-slate-500">No students are currently falling below the 75% bar.</p>
              </div>
            ) : (
              stats.lowAttendance.map(student => (
                <div key={student.id} class="flex items-center justify-between p-3 bg-amber-50/55 border border-amber-100 rounded-xl">
                  <div>
                    <span class="font-bold text-slate-850 text-sm block">{student.name}</span>
                    <span class="text-[11px] text-slate-500">{student.rollNumber} • {student.classSection}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-xs font-extrabold text-amber-600 bg-amber-100/50 px-2 py-0.5 rounded-full">
                      {student.percentage}%
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
