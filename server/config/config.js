import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dynamic path configuration relative to the server root
const DATA_DIR = path.join(__dirname, '../data');

export const config = {
  port: process.env.PORT || 5000,
  dataDir: DATA_DIR,
  studentsFilePath: path.join(DATA_DIR, 'students.json'),
  attendanceFilePath: path.join(DATA_DIR, 'attendance.json')
};
