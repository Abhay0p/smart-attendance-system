export class StudentService {
  constructor(studentRepository, attendanceRepository) {
    this.studentRepo = studentRepository;
    this.attendanceRepo = attendanceRepository;
  }

  // Helper to calculate student's attendance percentage and compile their history logs
  async _enrichStudent(student, attendanceLogs) {
    let totalClasses = 0;
    let presentCount = 0;
    const history = [];

    for (const log of attendanceLogs) {
      const record = log.records.find(r => r.studentId === student.id);
      if (record) {
        totalClasses++;
        if (record.status === 'Present') {
          presentCount++;
        }
        history.push({
          date: log.date,
          status: record.status
        });
      }
    }

    const attendancePercentage = totalClasses === 0 
      ? 100 
      : Math.round((presentCount / totalClasses) * 100);

    return {
      ...student,
      attendancePercentage,
      history
    };
  }

  async getAllStudents(searchQuery = '', filterClass = '') {
    const students = await this.studentRepo.getAll();
    const attendanceLogs = await this.attendanceRepo.getAll();

    // Map through students and calculate attendance percentage dynamically
    const enriched = await Promise.all(
      students.map(student => this._enrichStudent(student, attendanceLogs))
    );

    // Apply search and filter logic
    return enriched.filter(student => {
      const matchesSearch = searchQuery === '' || 
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesClass = filterClass === '' || 
        student.classSection.toLowerCase() === filterClass.toLowerCase();

      return matchesSearch && matchesClass;
    });
  }

  async getStudentById(id) {
    const student = await this.studentRepo.getById(id);
    if (!student) return null;

    const attendanceLogs = await this.attendanceRepo.getAll();
    return this._enrichStudent(student, attendanceLogs);
  }

  async createStudent(studentData) {
    // Basic validation
    if (!studentData.name || !studentData.rollNumber || !studentData.classSection || !studentData.email) {
      throw new Error('Missing required fields: name, rollNumber, classSection, and email are required');
    }
    return this.studentRepo.create(studentData);
  }

  async updateStudent(id, updatedData) {
    const existing = await this.studentRepo.getById(id);
    if (!existing) throw new Error('Student not found');
    
    return this.studentRepo.update(id, updatedData);
  }

  async deleteStudent(id) {
    const deleted = await this.studentRepo.delete(id);
    if (deleted) {
      // Referential integrity clean up
      await this.attendanceRepo.deleteStudentReferences(id);
    }
    return deleted;
  }
}
