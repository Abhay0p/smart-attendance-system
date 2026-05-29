import { StudentRepository } from '../repositories/studentRepository.js';
import { AttendanceRepository } from '../repositories/attendanceRepository.js';
import { AttendanceService } from '../services/attendanceService.js';

const studentRepository = new StudentRepository();
const attendanceRepository = new AttendanceRepository();
const attendanceService = new AttendanceService(studentRepository, attendanceRepository);

export class AttendanceController {
  static async getByDate(req, res, next) {
    try {
      // Default to today's ISO date string (YYYY-MM-DD) if none specified
      const dateStr = req.query.date || new Date().toISOString().split('T')[0];
      const sheet = await attendanceService.getAttendanceByDate(dateStr);
      
      res.json({
        success: true,
        data: sheet
      });
    } catch (error) {
      next(error);
    }
  }

  static async save(req, res, next) {
    try {
      const { date, records } = req.body;
      const savedSheet = await attendanceService.saveAttendance(date, records);
      
      res.json({
        success: true,
        message: 'Attendance register saved successfully',
        data: savedSheet
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAnalytics(req, res, next) {
    try {
      const analytics = await attendanceService.getAnalytics();
      res.json({
        success: true,
        data: analytics
      });
    } catch (error) {
      next(error);
    }
  }
}
