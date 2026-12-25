import mongoose from 'mongoose';
import { config } from './env.js';

mongoose.set('sanitizeFilter', true);

export async function connectDB() {
  if (!config.mongoUri) {
    console.error('[DB Error] MONGO_URI is required in production.');
    return null;
  }

  const opts = {
    serverSelectionTimeoutMS: 5000,
    maxPoolSize: 10,
    minPoolSize: 0,
    socketTimeoutMS: 45000,
  };

  try {
    const conn = await mongoose.connect(config.mongoUri, opts);
    console.log(`[DB] Connected to MongoDB: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`[DB Error] MongoDB connection failed: ${error.message}`);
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
