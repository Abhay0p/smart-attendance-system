import { Router } from 'express';
import { AttendanceController } from '../controllers/attendanceController.js';

const router = Router();

router.get('/', AttendanceController.getByDate);
router.post('/', AttendanceController.save);
router.get('/analytics', AttendanceController.getAnalytics);

export default router;
