import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

import env from './config/env.js';
import apiRoutes from './routes/index.js';
import { globalLimiter } from './middlewares/rateLimit.middleware.js';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';

export const app = express();

// Security Headers
app.use(helmet());

// Cross-Origin Resource Sharing
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);

// Request parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Request logging in development
if (env.isDevelopment) {
  app.use(morgan('dev'));
}

// Global API Rate Limiter
app.use('/api', globalLimiter);

// Master Routes
app.use('/api', apiRoutes);

// Root Welcome Route
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'CarePulse Hospital Management System (HMS) REST API',
    version: '1.0.0',
    documentation: '/api/health',
    status: 'online',
  });
});

// 404 Not Found Handler
app.use(notFoundHandler);

// Centralized Error Handler (Last in chain)
app.use(errorHandler);

export default app;
