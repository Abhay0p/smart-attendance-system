import fs from 'fs/promises';
import { config } from '../config/config.js';

export class StudentRepository {
  constructor() {
    this.filePath = config.studentsFilePath;
  }

  // Ensures file existence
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

  async getById(id) {
    const students = await this.getAll();
    return students.find(student => student.id === id) || null;
  }

  async create(studentData) {
    const students = await this.getAll();
    const newStudent = {
      id: `stu-${Date.now()}`,
      ...studentData
    };
    students.push(newStudent);
    await fs.writeFile(this.filePath, JSON.stringify(students, null, 2));
    return newStudent;
  }

  async update(id, updatedData) {
    const students = await this.getAll();
    const index = students.findIndex(student => student.id === id);
    if (index === -1) return null;

    students[index] = { ...students[index], ...updatedData };
    await fs.writeFile(this.filePath, JSON.stringify(students, null, 2));
    return students[index];
  }

  async delete(id) {
    const students = await this.getAll();
    const filtered = students.filter(student => student.id !== id);
    if (students.length === filtered.length) return false;

    await fs.writeFile(this.filePath, JSON.stringify(filtered, null, 2));
    return true;
  }
}
