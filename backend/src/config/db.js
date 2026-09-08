import mongoose from 'mongoose';
import { config } from './env.js';

export async function connectDB() {
  try {
    const conn = await mongoose.connect(config.mongoUri, {
      serverSelectionTimeoutMS: 3000,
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
