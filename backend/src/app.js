import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import healthRouter from './routes/health.js';
import authRouter from './routes/auth.js';
import projectsRouter from './routes/projects.js';
import aiRouter from './routes/ai.js';
import { config } from './config/env.js';
import { sanitizeRequest, securityHeaders } from './middleware/security.js';

mongoose.set('sanitizeFilter', true);

const app = express();

app.set('trust proxy', config.trustProxy);
app.disable('x-powered-by');
app.use(securityHeaders);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (config.corsOrigins.includes(origin)) return callback(null, true);
    const error = new Error('This origin is not allowed to access the API.');
    error.status = 403;
    error.code = 'CorsOriginDenied';
    return callback(error);
  },
  credentials: true,
}));
app.use('/api/ai/teach', express.json({ limit: '5mb' }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(sanitizeRequest);

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Routes
app.use('/api', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/ai', aiRouter);

// Root fallback
app.get('/', (req, res) => {
  res.json({
    name: 'Threadline API',
    description: 'Visual Distributed System Design & Architecture Validation Engine',
    health: '/api/health',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'NotFound',
    message: `Endpoint ${req.method} ${req.url} does not exist`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  const status = err.type === 'entity.parse.failed' ? 400 : err.status || 500;
  const error = err.code || (status >= 500 ? 'InternalServerError' : err.name || 'BadRequest');
  if (status >= 500) console.error('[Unhandled Error]', err);

  res.status(status).json({
    success: false,
    error,
    message:
      status >= 500 && config.isProduction
        ? 'An unexpected error occurred.'
        : err.message || 'An unexpected error occurred.',
  });
});

export default app;
