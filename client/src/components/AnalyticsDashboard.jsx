import React, { useState, useEffect } from 'react';
import { attendanceService } from '../services/api';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { BarChart3, TrendingUp, TrendingDown, Users, GraduationCap, Percent, AlertCircle } from 'lucide-react';

export default function AnalyticsDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const response = await attendanceService.getAnalytics();
        if (response.success) {
          setData(response.data);
        }
      } catch (err) {
        console.error('Failed to load analytics details', err);
      } finally {
        setLoading(false);
      }
    }
    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <div class="flex items-center justify-center min-h-[60vh]">
        <div class="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  if (!data || data.logsCount === 0) {
    return (
      <div class="glass-panel p-12 text-center rounded-3xl flex flex-col items-center justify-center space-y-4">
        <div class="p-4 bg-brand-50 text-brand-600 rounded-2xl">
          <AlertCircle class="h-10 w-10" />
        </div>
        <h2 class="text-xl font-bold text-slate-800">Insufficient Data</h2>
        <p class="text-slate-500 max-w-sm text-sm">
          We need daily attendance logs registered in the tracker before we can compile analytical statistics. Go mark attendance first!
        </p>
      </div>
    );
  }

  // Formatting Pie Chart aggregates
  const pieData = [
    { name: 'Present Logs', value: data.aggregateStats.present },
    { name: 'Absent Logs', value: data.aggregateStats.absent }
  ];

  const PIE_COLORS = ['#10b981', '#f43f5e']; // Emerald and Rose

  return (
    <div class="space-y-8 animate-fade-in">
      {/* Visual Title Header */}
      <div>
        <h1 class="text-2xl font-extrabold text-slate-800 tracking-tight">Performance Analytics</h1>
        <p class="text-sm text-slate-500">Visual insights on classroom trends, aggregates, and standout student rates.</p>
      </div>

      {/* Analytics Numerical Cards */}
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div class="glass-panel p-6 rounded-2xl flex items-center gap-5">
          <div class="p-4 bg-brand-50 text-brand-600 rounded-xl">
            <Users class="h-6 w-6" />
          </div>
          <div>
            <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Total Students</span>
            <span class="text-2xl font-bold text-slate-800">{data.totalStudents}</span>
          </div>
        </div>

        <div class="glass-panel p-6 rounded-2xl flex items-center gap-5">
          <div class="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
            <Percent class="h-6 w-6" />
          </div>
          <div>
            <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Class Average</span>
            <span class="text-2xl font-bold text-slate-800">{data.aggregateStats.overallPercentage}%</span>
          </div>
        </div>

        <div class="glass-panel p-6 rounded-2xl flex items-center gap-5">
          <div class="p-4 bg-violet-50 text-violet-600 rounded-xl">
            <BarChart3 class="h-6 w-6" />
          </div>
          <div>
            <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Total Class Sessions</span>
            <span class="text-2xl font-bold text-slate-800">{data.logsCount}</span>
          </div>
        </div>
      </div>

      {/* Recharts Grid Panels */}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Trend Area Chart (Historical timeline) */}
        <div class="glass-panel p-6 rounded-2xl lg:col-span-2 space-y-4">
          <div class="flex items-center gap-2">
            <TrendingUp class="h-5 w-5 text-brand-500" />
            <h3 class="font-bold text-slate-800 text-base">Classroom Trend Over Time</h3>
          </div>
          <p class="text-xs text-slate-500">Reviews the average student percentage rate per scheduled session.</p>
          
          <div class="h-[280px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.dailyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4a6cc4" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#4a6cc4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  stroke="#94a3b8" 
                  fontSize={11} 
                  tickLine={false} 
                  tickFormatter={(tick) => tick.split('-').slice(1).join('/')}
                />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={11} 
                  tickLine={false} 
                  domain={[0, 100]}
                />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(255, 255, 255, 0.95)', 
                    border: '1px solid #e2e8f0', 
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                    fontSize: '12px'
                  }} 
                />
                <Legend verticalAlign="top" height={36} iconType="circle" />
                <Area 
                  type="monotone" 
                  name="Attendance Percentage"
                  dataKey="presentRate" 
                  stroke="#4a6cc4" 
                  strokeWidth={2.5}
                  fillOpacity={1} 
                  fill="url(#colorRate)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Aggregates Present vs Absent Pie Chart */}
        <div class="glass-panel p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-2">
              <Percent class="h-5 w-5 text-emerald-500" />
              <h3 class="font-bold text-slate-800 text-base">Aggregate Tally Ratio</h3>
            </div>
            <p class="text-xs text-slate-500">Aggregate sum of active status codes across all historical sessions.</p>
          </div>

          <div class="h-[220px] w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center stat inside donut chart */}
            <div class="absolute flex flex-col items-center justify-center">
              <span class="text-2xl font-black text-slate-800">{data.aggregateStats.overallPercentage}%</span>
              <span class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Average</span>
            </div>
          </div>

          <div class="flex justify-center gap-6 pb-2 text-xs font-semibold">
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 bg-emerald-500 rounded-full block"></span>
              <span class="text-slate-600">Present ({data.aggregateStats.present})</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 bg-rose-500 rounded-full block"></span>
              <span class="text-slate-600">Absent ({data.aggregateStats.absent})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Standings Grid (Top vs Low perform list) */}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Top Performers */}
        <div class="glass-panel p-6 rounded-2xl space-y-4">
          <div class="flex items-center gap-2">
            <GraduationCap class="h-5 w-5 text-emerald-500" />
            <h3 class="font-bold text-slate-850 text-base">Top Performing Attendance</h3>
          </div>
          <p class="text-xs text-slate-500">Students maintaining exceptional attendance rate records.</p>
          
          <div class="space-y-3 pt-2">
            {data.topAttendance.map((student) => (
              <div key={student.id} class="flex items-center justify-between p-3.5 bg-emerald-50/40 border border-emerald-100/60 rounded-xl hover-scale">
                <div>
                  <span class="font-bold text-slate-800 text-sm block">{student.name}</span>
                  <span class="text-[11px] text-slate-500 font-medium">{student.rollNumber} • {student.classSection}</span>
                </div>
                <span class="text-xs font-extrabold text-emerald-600 bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-200/50">
                  {student.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Low Performers */}
        <div class="glass-panel p-6 rounded-2xl space-y-4">
          <div class="flex items-center gap-2">
            <AlertCircle class="h-5 w-5 text-rose-500" />
            <h3 class="font-bold text-slate-850 text-base">Low Standing Attendance</h3>
          </div>
          <p class="text-xs text-slate-500">Students with low scores requiring academic counseling.</p>
          
          <div class="space-y-3 pt-2">
            {data.lowAttendance.map((student) => (
              <div key={student.id} class="flex items-center justify-between p-3.5 bg-rose-50/40 border border-rose-100/60 rounded-xl hover-scale">
                <div>
                  <span class="font-bold text-slate-800 text-sm block">{student.name}</span>
                  <span class="text-[11px] text-slate-500 font-medium">{student.rollNumber} • {student.classSection}</span>
                </div>
                <span class="text-xs font-extrabold text-rose-600 bg-rose-100/80 px-3 py-1 rounded-full border border-rose-200/50">
                  {student.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
