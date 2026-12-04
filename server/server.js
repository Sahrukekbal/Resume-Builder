import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, isDatabaseConnected } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import { createDocumentRoutes } from './routes/createDocumentRoutes.js';
import Resume from './models/Resume.js';
import Cv from './models/Cv.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = new Set(
  [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5174',
    process.env.CLIENT_URL,
  ].filter(Boolean)
);

// Allow requests from the React frontend
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
  })
);

// Parse JSON request bodies (10mb limit supports base64 profile photo uploads)
app.use(express.json({ limit: '10mb' }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    database: isDatabaseConnected() ? 'connected' : 'disconnected',
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/resumes', createDocumentRoutes(Resume, 'resume'));
app.use('/api/cvs', createDocumentRoutes(Cv, 'cv'));

// Start Express immediately and connect to MongoDB Atlas
app.listen(PORT, () => {
  console.log(`🚀 CraftCV Server running on http://localhost:${PORT}`);
});

connectDB();
