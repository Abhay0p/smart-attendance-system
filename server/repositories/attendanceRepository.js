import fs from 'fs/promises';
import { config } from '../config/config.js';

export class AttendanceRepository {
  constructor() {
    this.filePath = config.attendanceFilePath;
  }

  async _ensureFile() {
    try {
      await fs.access(this.filePath);
    } catch {
      await fs.writeFile(this.filePath, JSON.stringify([], null, 2));
    }
  }

  async getAll() {
    await this._ensureFile();
    const data = await fs.readFile(this.filePath, 'utf-8');
    return JSON.parse(data || '[]');
  }

  async getByDate(date) {
    const logs = await this.getAll();
    return logs.find(log => log.date === date) || null;
  }

  async save(date, records) {
    const logs = await this.getAll();
    const existingIndex = logs.findIndex(log => log.date === date);

    const sheet = { date, records };

    if (existingIndex !== -1) {
      logs[existingIndex] = sheet;
    } else {
      logs.push(sheet);
    }

    // Sort registers chronologically by date
    logs.sort((a, b) => new Date(a.date) - new Date(b.date));

    await fs.writeFile(this.filePath, JSON.stringify(logs, null, 2));
    return sheet;
  }

  async deleteStudentReferences(studentId) {
    const logs = await this.getAll();
    let changed = false;

    const updatedLogs = logs.map(log => {
      const filteredRecords = log.records.filter(r => r.studentId !== studentId);
      if (filteredRecords.length !== log.records.length) {
        changed = true;
        return { ...log, records: filteredRecords };
      }
      return log;
    });

    if (changed) {
      await fs.writeFile(this.filePath, JSON.stringify(updatedLogs, null, 2));
    }
    return changed;
  }
}
