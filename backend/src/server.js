import app from './app.js';
import { connectDB } from './config/db.js';
import { config } from './config/env.js';

async function startServer() {
  await connectDB();

  const server = app.listen(config.port, () => {
    console.log(`🚀 [Threadline API] Listening on http://localhost:${config.port}`);
    console.log(`🩺 [Health Check] Available at http://localhost:${config.port}/api/health`);
  });

  const shutdown = async () => {
    console.log('\n[Threadline API] Shutting down gracefully...');
    server.close(() => {
      console.log('[Threadline API] Closed HTTP server');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer();
