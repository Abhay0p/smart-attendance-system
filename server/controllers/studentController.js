import { StudentRepository } from '../repositories/studentRepository.js';
import { AttendanceRepository } from '../repositories/attendanceRepository.js';
import { StudentService } from '../services/studentService.js';

const studentRepository = new StudentRepository();
const attendanceRepository = new AttendanceRepository();
const studentService = new StudentService(studentRepository, attendanceRepository);

export class StudentController {
  static async getAll(req, res, next) {
    try {
      const { q, classSection } = req.query;
      const students = await studentService.getAllStudents(q || '', classSection || '');
      res.json({
        success: true,
        data: students
      });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const student = await studentService.getStudentById(id);
      
      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found'
        });
      }

      res.json({
        success: true,
        data: student
      });
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const student = await studentService.createStudent(req.body);
      res.status(201).json({
        success: true,
        message: 'Student created successfully',
        data: student
      });
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;
      const student = await studentService.updateStudent(id, req.body);
      
      res.json({
        success: true,
        message: 'Student updated successfully',
        data: student
      });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;
      const deleted = await studentService.deleteStudent(id);
      
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Student not found'
        });
      }

      res.json({
        success: true,
        message: 'Student deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  }
}
