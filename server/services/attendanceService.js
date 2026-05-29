export class AttendanceService {
  constructor(studentRepository, attendanceRepository) {
    this.studentRepo = studentRepository;
    this.attendanceRepo = attendanceRepository;
  }

  async getAttendanceByDate(date) {
    if (!date) throw new Error('Date parameter is required');

    const log = await this.attendanceRepo.getByDate(date);
    const allStudents = await this.studentRepo.getAll();

    // If no register sheet exists for this date, provide a prefilled list with 'Present'
    if (!log) {
      return {
        date,
        records: allStudents.map(student => ({
          studentId: student.id,
          name: student.name,
          rollNumber: student.rollNumber,
          classSection: student.classSection,
          status: 'Present' // Default status
        })),
        isNew: true
      };
    }

    // Enrich the saved log with student names & metadata
    const enrichedRecords = allStudents.map(student => {
      const savedRecord = log.records.find(r => r.studentId === student.id);
      return {
        studentId: student.id,
        name: student.name,
        rollNumber: student.rollNumber,
        classSection: student.classSection,
        status: savedRecord ? savedRecord.status : 'Present' // Default to present if student is newly added
      };
    });

    return {
      date,
      records: enrichedRecords,
      isNew: false
    };
  }

  async saveAttendance(date, records) {
    if (!date || !Array.isArray(records)) {
      throw new Error('Valid date and records array are required');
    }

    // Validate and clean up records before saving
    const cleanedRecords = records.map(r => ({
      studentId: r.studentId,
      status: r.status === 'Absent' ? 'Absent' : 'Present'
    }));

    return this.attendanceRepo.save(date, cleanedRecords);
  }

  async getAnalytics() {
    const students = await this.studentRepo.getAll();
    const logs = await this.attendanceRepo.getAll();

    const totalStudents = students.length;

    // Calculate dynamic percentages for all students
    const studentStats = await Promise.all(
      students.map(async (student) => {
        let total = 0;
        let present = 0;
        
        logs.forEach(log => {
          const rec = log.records.find(r => r.studentId === student.id);
          if (rec) {
            total++;
            if (rec.status === 'Present') present++;
          }
        });

        const pct = total === 0 ? 100 : Math.round((present / total) * 100);
        return {
          id: student.id,
          name: student.name,
          rollNumber: student.rollNumber,
          classSection: student.classSection,
          percentage: pct
        };
      })
    );

    // Present vs Absent ratio across all logs
    let totalPresents = 0;
    let totalAbsents = 0;

    logs.forEach(log => {
      log.records.forEach(r => {
        if (r.status === 'Present') totalPresents++;
        else totalAbsents++;
      });
    });

    // Attendance percentage graph (Chronological daily average rates)
    const dailyTrend = logs.map(log => {
      const dailyTotal = log.records.length;
      const dailyPresent = log.records.filter(r => r.status === 'Present').length;
      const rate = dailyTotal === 0 ? 100 : Math.round((dailyPresent / dailyTotal) * 100);
      
      return {
        date: log.date,
        presentRate: rate,
        presentCount: dailyPresent,
        absentCount: dailyTotal - dailyPresent
      };
    });

    // Top & Low performers sorting
    const sortedStats = [...studentStats].sort((a, b) => b.percentage - a.percentage);
    
    const topAttendance = sortedStats.slice(0, 3);
    const lowAttendance = [...sortedStats].reverse().slice(0, 3);

    return {
      totalStudents,
      logsCount: logs.length,
      aggregateStats: {
        present: totalPresents,
        absent: totalAbsents,
        overallPercentage: studentStats.length === 0 
          ? 100 
          : Math.round(studentStats.reduce((sum, s) => sum + s.percentage, 0) / studentStats.length)
      },
      dailyTrend,
      topAttendance,
      lowAttendance
    };
  }
}
