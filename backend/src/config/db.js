import mongoose from 'mongoose';

const DEFAULT_MONGO_URI =
  'mongodb+srv://sharmaadityaa977_db_user:mSOQSRyFHUeM6Gz9@threadline-mark1.sctohuu.mongodb.net/threadline?retryWrites=true&w=majority&appName=threadline-mark1';

export async function connectDB() {
  try {
    const mongoUri = process.env.MONGO_URI || DEFAULT_MONGO_URI;
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
      maxPoolSize: 10,
      minPoolSize: 2,
      socketTimeoutMS: 45000,
    });
    console.log(`[DB] Connected to MongoDB: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`[DB Error] MongoDB connection failed: ${error.message}`);
    // Don't crash immediately in dev if DB is starting up, but log clearly
    return null;
  }
}

export function getDBStatus() {
  const stateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  const state = mongoose.connection.readyState;
  return {
    state: stateMap[state] || 'unknown',
    connected: state === 1,
    host: mongoose.connection.host || null,
    name: mongoose.connection.name || null,
  };
}
