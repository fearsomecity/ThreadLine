import express from 'express';
import { getDBStatus } from '../config/db.js';

const router = express.Router();

router.get('/health', (req, res) => {
  const dbStatus = getDBStatus();
  const uptimeSeconds = Math.floor(process.uptime());

  res.status(200).json({
    status: 'ok',
    service: 'threadline-api',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
    uptime: `${uptimeSeconds}s`,
    memory: {
      heapUsedMB: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
      rssMB: Math.round(process.memoryUsage().rss / 1024 / 1024),
    },
    database: dbStatus,
  });
});

router.get('/ready', (req, res) => {
  const database = getDBStatus();
  const ready = database.connected;

  res.status(ready ? 200 : 503).json({
    status: ready ? 'ready' : 'degraded',
    service: 'threadline-api',
    database,
  });
});

export default router;
