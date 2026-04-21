import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { initDatabase } from './database/connection';
import authRoutes from './routes/auth';
import studentRoutes from './routes/students';
import roomRoutes from './routes/rooms';
import serviceRoutes from './routes/services';
import allocationRoutes from './routes/allocations';
import { authenticate, authorize, errorHandler } from './middleware/auth';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize database
initDatabase().then(() => {
  console.log('🗄️ Database initialized');
}).catch((error) => {
  console.error('❌ Database initialization failed:', error);
  process.exit(1);
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/allocations', allocationRoutes);
app.use('/api/services', serviceRoutes);

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ message: 'Server is running', timestamp: new Date() });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 API Documentation: http://localhost:${PORT}/api-docs`);
});

export default app;
