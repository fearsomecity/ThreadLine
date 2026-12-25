import express from 'express';
import { getDBStatus } from '../config/db.js';

const router = express.Router();

router.get('/health', (req, res) => {
  const dbStatus = getDBStatus();

  res.status(200).json({
    status: 'ok',
    service: 'threadline-api',
    timestamp: new Date().toISOString(),
    database: {
      state: dbStatus.state,
      connected: dbStatus.connected,
    },
  });
});

router.get('/ready', (req, res) => {
  const dbStatus = getDBStatus();
  const ready = dbStatus.connected;

  res.status(ready ? 200 : 503).json({
    status: ready ? 'ready' : 'degraded',
    service: 'threadline-api',
    database: {
      state: dbStatus.state,
      connected: dbStatus.connected,
    },
  });
});

export default router;
