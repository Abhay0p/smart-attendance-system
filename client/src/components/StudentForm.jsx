import React, { useState, useEffect } from 'react';
import { studentService } from '../services/api';
import { X, User, Hash, School, Mail } from 'lucide-react';

export default function StudentForm({ student, onClose, onSaved }) {
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    classSection: 'CSE-A',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isEdit = !!student;

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name || '',
        rollNumber: student.rollNumber || '',
        classSection: student.classSection || 'CSE-A',
        email: student.email || ''
      });
    }
  }, [student]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please provide a valid email address.');
      setLoading(false);
      return;
    }

    try {
      let response;
      if (isEdit) {
        response = await studentService.update(student.id, formData);
      } else {
        response = await studentService.create(formData);
      }

      if (response.success) {
        onSaved();
        onClose();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
      <div class="glass-panel w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl animate-scale-up">
        {/* Header Header */}
        <div class="relative bg-gradient-to-tr from-brand-600 to-brand-500 text-white px-6 py-5 flex items-center justify-between">
          <div>
            <h3 class="font-extrabold text-lg tracking-tight">
              {isEdit ? 'Update Student Record' : 'Register New Student'}
            </h3>
            <p class="text-xs text-brand-100 font-medium">Fill in details to save record database.</p>
          </div>
          <button 
            onClick={onClose}
            class="p-1.5 hover:bg-white/10 rounded-full transition-all text-white/90 hover:text-white"
          >
            <X class="h-5 w-5" />
          </button>
        </div>

        {/* Content Form Form */}
        <form onSubmit={handleSubmit} class="p-6 space-y-5">
          {error && (
            <div class="p-3 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-xs font-semibold">
              {error}
            </div>
          )}

          <div class="space-y-4">
            {/* Name Input */}
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider block">Full Name</label>
              <div class="relative">
                <User class="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Johnathan Doe"
                  class="w-full pl-10 pr-4 py-2.5 border border-slate-200 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl outline-none text-slate-700 bg-slate-50/50 text-sm transition-all"
                />
              </div>
            </div>

            {/* Roll Number Input */}
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider block">Roll Number</label>
              <div class="relative">
                <Hash class="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  name="rollNumber"
                  required
                  value={formData.rollNumber}
                  onChange={handleChange}
                  placeholder="e.g. CS-124"
                  class="w-full pl-10 pr-4 py-2.5 border border-slate-200 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl outline-none text-slate-700 bg-slate-50/50 text-sm transition-all"
                />
              </div>
            </div>

            {/* Class Section Select */}
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider block">Class & Section</label>
              <div class="relative">
                <School class="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <select
                  name="classSection"
                  value={formData.classSection}
                  onChange={handleChange}
                  class="w-full pl-10 pr-8 py-2.5 border border-slate-200 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl outline-none text-slate-650 bg-slate-50/50 text-sm cursor-pointer transition-all appearance-none"
                >
                  <option value="CSE-A">CSE-A</option>
                  <option value="CSE-B">CSE-B</option>
                  <option value="CSE-C">CSE-C</option>
                </select>
              </div>
            </div>

            {/* Email Input */}
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider block">Email Address</label>
              <div class="relative">
                <Mail class="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. email@example.com"
                  class="w-full pl-10 pr-4 py-2.5 border border-slate-200 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl outline-none text-slate-700 bg-slate-50/50 text-sm transition-all"
                />
              </div>
            </div>
          </div>

          {/* Footer Submit Buttons */}
          <div class="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all text-sm font-semibold disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              class="px-5 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-xl transition-all shadow-lg shadow-brand-500/10 text-sm font-semibold disabled:opacity-50 flex items-center gap-1.5"
            >
              {loading ? (
                <>
                  <div class="animate-spin rounded-full h-3.5 w-3.5 border-t-2 border-b-2 border-white"></div>
                  <span>Saving...</span>
                </>
              ) : (
                'Save Student'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
