import React, { useState, useEffect } from 'react';
import { studentService } from '../services/api';
import { exportToCSV } from '../utils/csvExport';
import { Search, Plus, Edit2, Trash2, FileSpreadsheet, Filter, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import StudentForm from './StudentForm';

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [loading, setLoading] = useState(true);
  
  // Modal tracking
  const [formOpen, setFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  async function loadStudents() {
    setLoading(true);
    try {
      const response = await studentService.getAll(search, selectedClass);
      if (response.success) {
        setStudents(response.data);
      }
    } catch (err) {
      console.error('Failed to load student list', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, [search, selectedClass]);

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you absolutely sure you want to delete ${name}? This will also clean up their historical attendance logs.`)) {
      try {
        const response = await studentService.delete(id);
        if (response.success) {
          loadStudents();
        }
      } catch (err) {
        alert('Failed to delete student');
      }
    }
  };

  const handleOpenCreate = () => {
    setEditingStudent(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (student) => {
    setEditingStudent(student);
    setFormOpen(true);
  };

  const handleExportCSV = () => {
    const headers = {
      id: 'Student ID',
      name: 'Full Name',
      rollNumber: 'Roll Number',
      classSection: 'Class & Section',
      email: 'Email Address',
      attendancePercentage: 'Attendance %'
    };
    exportToCSV('Student_Database', students, headers);
  };

  // Helper to determine badge colors based on attendance percentage
  const getAttendanceBadge = (pct) => {
    if (pct >= 85) {
      return (
        <span class="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
          <CheckCircle2 class="h-3 w-3" /> {pct}%
        </span>
      );
    } else if (pct >= 75) {
      return (
        <span class="flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          <CheckCircle2 class="h-3 w-3" /> {pct}%
        </span>
      );
    } else if (pct >= 50) {
      return (
        <span class="flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
          <AlertCircle class="h-3 w-3" /> {pct}%
        </span>
      );
    } else {
      return (
        <span class="flex items-center gap-1.5 text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
          <XCircle class="h-3 w-3" /> {pct}%
        </span>
      );
    }
  };

  return (
    <div class="space-y-6 animate-fade-in">
      {/* Title Header Section */}
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-extrabold text-slate-800 tracking-tight">Student Directory</h1>
          <p class="text-sm text-slate-500">Manage student records, filter listings, and export Excel-ready spreadsheets.</p>
        </div>
        
        <div class="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            class="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 hover:text-brand-600 hover:border-brand-300 rounded-xl transition-all shadow-premium text-sm font-semibold"
          >
            <FileSpreadsheet class="h-4 w-4" /> Export CSV
          </button>
          
          <button
            onClick={handleOpenCreate}
            class="flex items-center gap-2 px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl transition-all shadow-lg shadow-brand-500/15 text-sm font-semibold"
          >
            <Plus class="h-4 w-4" /> Add Student
          </button>
        </div>
      </div>

      {/* Query Search / Filter Panel */}
      <div class="glass-panel p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="relative sm:col-span-2">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, roll number, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            class="w-full pl-10 pr-4 py-2 border border-slate-200 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl outline-none text-slate-700 bg-white/50 text-sm transition-all"
          />
        </div>
        
        <div class="relative">
          <Filter class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            class="w-full pl-10 pr-8 py-2 border border-slate-200 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl outline-none text-slate-600 bg-white/50 text-sm appearance-none cursor-pointer transition-all"
          >
            <option value="">All Classes</option>
            <option value="CSE-A">CSE-A</option>
            <option value="CSE-B">CSE-B</option>
            <option value="CSE-C">CSE-C</option>
          </select>
        </div>
      </div>

      {/* Database Display Table */}
      <div class="glass-panel rounded-2xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th class="px-6 py-4">Student Info</th>
                <th class="px-6 py-4">Roll Number</th>
                <th class="px-6 py-4">Class/Section</th>
                <th class="px-6 py-4">Attendance Rate</th>
                <th class="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100/60 text-sm text-slate-700">
              {loading ? (
                <tr>
                  <td colSpan="5" class="px-6 py-10 text-center text-slate-400">
                    <div class="flex justify-center items-center gap-2">
                      <div class="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-brand-500"></div>
                      <span>Loading database files...</span>
                    </div>
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan="5" class="px-6 py-12 text-center text-slate-400">
                    No student records found matching details.
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id} class="hover:bg-brand-50/20 transition-colors">
                    <td class="px-6 py-4">
                      <div class="font-bold text-slate-800">{student.name}</div>
                      <div class="text-xs text-slate-400 font-medium">{student.email}</div>
                    </td>
                    <td class="px-6 py-4 font-semibold text-slate-600">{student.rollNumber}</td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-semibold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-lg border border-brand-100">
                        {student.classSection}
                      </span>
                    </td>
                    <td class="px-6 py-4">{getAttendanceBadge(student.attendancePercentage)}</td>
                    <td class="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(student)}
                        class="p-2 hover:bg-brand-50 text-slate-500 hover:text-brand-600 rounded-lg transition-all inline-flex items-center"
                        title="Edit Student"
                      >
                        <Edit2 class="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(student.id, student.name)}
                        class="p-2 hover:bg-rose-50 text-slate-500 hover:text-rose-600 rounded-lg transition-all inline-flex items-center"
                        title="Delete Student"
                      >
                        <Trash2 class="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form Overlay */}
      {formOpen && (
        <StudentForm
          student={editingStudent}
          onClose={() => setFormOpen(false)}
          onSaved={loadStudents}
        />
      )}
    </div>
  );
}
