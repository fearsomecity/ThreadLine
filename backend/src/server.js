import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';

const PORT = parseInt(process.env.PORT || '5001', 10);

async function startServer() {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`🚀 [Threadline API] Listening on http://localhost:${PORT}`);
    console.log(`🩺 [Health Check] Available at http://localhost:${PORT}/api/health`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\n❌ [Threadline API Error] Port ${PORT} is already in use by another instance.`);
      console.error(`💡 Run: npx kill-port ${PORT} or terminate the existing process.\n`);
      process.exit(1);
    } else {
      console.error('❌ [Server Error]', err);
      process.exit(1);
    }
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
