import React, { useState, useEffect } from 'react';
import { attendanceService } from '../services/api';
import { exportToCSV } from '../utils/csvExport';
import { Calendar, Save, Check, X, FileSpreadsheet, Sparkles, CheckSquare, XSquare } from 'lucide-react';

export default function AttendanceTracker() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  async function loadSheet() {
    setLoading(true);
    setMessage({ text: '', type: '' });
    try {
      const response = await attendanceService.getByDate(date);
      if (response.success) {
        setRecords(response.data.records);
      }
    } catch (err) {
      console.error('Failed to load attendance sheet', err);
      setMessage({ text: 'Error loading attendance records.', type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSheet();
  }, [date]);

  // Toggle status between Present and Absent
  const handleToggle = (studentId) => {
    setRecords(prev =>
      prev.map(rec =>
        rec.studentId === studentId
          ? { ...rec, status: rec.status === 'Present' ? 'Absent' : 'Present' }
          : rec
      )
    );
  };

  // Bulk operation helpers
  const handleBulkMark = (status) => {
    setRecords(prev => prev.map(rec => ({ ...rec, status })));
  };

  // Save register sheet
  const handleSave = async () => {
    setSaving(true);
    setMessage({ text: '', type: '' });
    try {
      const response = await attendanceService.save(date, records);
      if (response.success) {
        setMessage({ text: 'Attendance sheet saved successfully!', type: 'success' });
        // Fade message after 3 seconds
        setTimeout(() => setMessage({ text: '', type: '' }), 3000);
      }
    } catch (err) {
      setMessage({ text: 'Failed to save attendance register.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  // Export specific date records to CSV
  const handleExportCSV = () => {
    const headers = {
      studentId: 'Student ID',
      name: 'Full Name',
      rollNumber: 'Roll Number',
      classSection: 'Class',
      status: 'Status'
    };
    exportToCSV(`Attendance_Sheet_${date}`, records, headers);
  };

  return (
    <div class="space-y-6 animate-fade-in">
      {/* Title Header Header */}
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-extrabold text-slate-800 tracking-tight">Daily Attendance Tracker</h1>
          <p class="text-sm text-slate-500">Pick a calendar date, toggle student attendance check-ins, and save records.</p>
        </div>
        
        {/* Date Selector Input */}
        <div class="flex items-center gap-3">
          <div class="relative bg-white border border-slate-200 shadow-premium rounded-xl flex items-center px-3.5 py-2">
            <Calendar class="h-4 w-4 text-slate-400 mr-2" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              class="outline-none border-none text-slate-700 font-semibold text-sm cursor-pointer bg-transparent"
            />
          </div>

          <button
            onClick={handleExportCSV}
            disabled={records.length === 0}
            class="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 hover:text-brand-600 hover:border-brand-300 rounded-xl transition-all shadow-premium text-sm font-semibold disabled:opacity-50"
            title="Download CSV log"
          >
            <FileSpreadsheet class="h-4 w-4" /> Export CSV
          </button>
        </div>
      </div>

      {/* Quick Status / Alert Message Toast */}
      {message.text && (
        <div class={`p-4 rounded-xl text-sm font-bold border transition-all animate-scale-up ${
          message.type === 'success' 
            ? 'bg-emerald-50 border-emerald-100 text-emerald-600' 
            : 'bg-rose-50 border-rose-100 text-rose-600'
        }`}>
          {message.text}
        </div>
      )}

      {/* Control Shortcuts Panel */}
      <div class="glass-panel p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1.5 flex items-center gap-1.5">
            <Sparkles class="h-3.5 w-3.5 text-brand-500" /> Shortcuts:
          </span>
          <button
            onClick={() => handleBulkMark('Present')}
            disabled={loading}
            class="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-brand-600 bg-brand-50 hover:bg-brand-100 border border-brand-100 rounded-xl transition-all disabled:opacity-50"
          >
            <CheckSquare class="h-3.5 w-3.5" /> Mark All Present
          </button>
          <button
            onClick={() => handleBulkMark('Absent')}
            disabled={loading}
            class="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-100 rounded-xl transition-all disabled:opacity-50"
          >
            <XSquare class="h-3.5 w-3.5" /> Mark All Absent
          </button>
        </div>

        <div class="text-xs font-semibold text-slate-500 bg-slate-100/50 px-3 py-1.5 rounded-xl border border-slate-200/40">
          Total Logged: <span class="font-bold text-slate-800">{records.length}</span> • 
          Present: <span class="font-bold text-emerald-600">{records.filter(r => r.status === 'Present').length}</span> • 
          Absent: <span class="font-bold text-rose-600">{records.filter(r => r.status === 'Absent').length}</span>
        </div>
      </div>

      {/* Attendance Logging Table */}
      <div class="glass-panel rounded-2xl overflow-hidden shadow-premium">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th class="px-6 py-4">Student Info</th>
                <th class="px-6 py-4">Roll Number</th>
                <th class="px-6 py-4">Class</th>
                <th class="px-6 py-4 text-center">Status</th>
                <th class="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100/60 text-sm text-slate-700">
              {loading ? (
                <tr>
                  <td colSpan="5" class="px-6 py-12 text-center text-slate-400">
                    <div class="flex justify-center items-center gap-2">
                      <div class="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-brand-500"></div>
                      <span>Loading class sheet...</span>
                    </div>
                  </td>
                </tr>
              ) : records.length === 0 ? (
                <tr>
                  <td colSpan="5" class="px-6 py-12 text-center text-slate-400">
                    No active student records available to track. Please register students first!
                  </td>
                </tr>
              ) : (
                records.map((record) => {
                  const isPresent = record.status === 'Present';
                  return (
                    <tr key={record.studentId} class="hover:bg-brand-50/10 transition-colors">
                      <td class="px-6 py-4 font-bold text-slate-800">{record.name}</td>
                      <td class="px-6 py-4 font-semibold text-slate-500">{record.rollNumber}</td>
                      <td class="px-6 py-4">
                        <span class="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md">
                          {record.classSection}
                        </span>
                      </td>
                      <td class="px-6 py-4">
                        <div class="flex justify-center">
                          <button
                            onClick={() => handleToggle(record.studentId)}
                            class={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                              isPresent
                                ? 'bg-emerald-50 border-emerald-100 text-emerald-600 shadow-sm shadow-emerald-500/5'
                                : 'bg-rose-50 border-rose-100 text-rose-600 shadow-sm shadow-rose-500/5'
                            }`}
                          >
                            {isPresent ? (
                              <>
                                <Check class="h-3.5 w-3.5" /> Present
                              </>
                            ) : (
                              <>
                                <X class="h-3.5 w-3.5" /> Absent
                              </>
                            )}
                          </button>
                        </div>
                      </td>
                      <td class="px-6 py-4 text-right">
                        {/* Switch Switch Slide Toggle for tablet/desktop */}
                        <div class="flex justify-end items-center">
                          <button
                            onClick={() => handleToggle(record.studentId)}
                            class={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors outline-none focus:ring-0 ${
                              isPresent ? 'bg-emerald-500' : 'bg-slate-200'
                            }`}
                          >
                            <span
                              class={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                isPresent ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Save Operations bar */}
        {records.length > 0 && (
          <div class="bg-slate-50/70 border-t border-slate-100 p-4 flex items-center justify-end">
            <button
              onClick={handleSave}
              disabled={saving || loading}
              class="flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl transition-all shadow-lg shadow-brand-500/10 text-sm font-bold disabled:opacity-50"
            >
              {saving ? (
                <>
                  <div class="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
                  <span>Saving Register...</span>
                </>
              ) : (
                <>
                  <Save class="h-4 w-4" /> Save Attendance Sheet
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
