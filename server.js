import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import apiRouter from './src/backend/routes/api.js';
import { initDatabase } from './src/backend/config/database.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Core Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request Logging in Development / Info
app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  }
  next();
});

// Mount API Routes
app.use('/api', apiRouter);

// Serve Built Frontend (Static Files)
const distPath = path.resolve(__dirname, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));

  // SPA fallback for all non-API GET requests
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  // If dist doesn't exist yet (e.g. initial dev mode before build)
  app.get('/', (req, res) => {
    res.json({
      message: 'Library Management System API is live! Frontend is building or in dev mode.',
      apiDocs: '/api/health',
      endpoints: [
        '/api/books',
        '/api/members',
        '/api/circulation',
        '/api/fines',
        '/api/stats/dashboard',
        '/api/settings'
      ]
    });
  });
}

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'production' ? undefined : err.message
  });
});

// Initialize database and start server
const startServer = async () => {
  try {
    console.log('Initializing Library database...');
    await initDatabase();

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`====================================================`);
      console.log(`🚀 Library Management System Monolith is LIVE!`);
      console.log(`📡 Local URL:   http://localhost:${PORT}`);
      console.log(`🌐 Environment: ${process.env.NODE_ENV || 'production'}`);
      console.log(`📦 Database:    SQLite Embedded (Zero configuration)`);
      console.log(`====================================================`);
    });
  } catch (error) {
    console.error('Fatal initialization error:', error);
    process.exit(1);
  }
};

startServer();
