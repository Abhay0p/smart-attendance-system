import express from 'express';
import cors from 'cors';
import { config } from './config/config.js';
import studentRoutes from './routes/studentRoutes.js';
import attendanceRoutes from './routes/attendanceRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Standard middleware
app.use(cors());
app.use(express.json());

// Routes mapping
app.use('/api/students', studentRoutes);
app.use('/api/attendance', attendanceRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'Healthy', time: new Date() });
});

// Centralized error handler
app.use(errorHandler);

// Start listening
app.listen(config.port, () => {
  console.log(`=============================================`);
  console.log(`  Smart Attendance Server running on port ${config.port}`);
  console.log(`=============================================`);
});
