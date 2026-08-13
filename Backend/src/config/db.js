import mongoose from 'mongoose';
import env from './env.js';

class Database {
  constructor() {
    this._isConnected = false;
  }

  async connect() {
    if (this._isConnected) {
      return mongoose.connection;
    }

    try {
      mongoose.set('strictQuery', true);
      mongoose.set('bufferTimeoutMS', 2500);
      const conn = await mongoose.connect(env.MONGO_URI, {
        serverSelectionTimeoutMS: 2500,
      });

      this._isConnected = true;
      console.log(`[Database] MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);

      mongoose.connection.on('error', (err) => {
        console.error('[Database] MongoDB runtime connection error:', err.message);
      });

      mongoose.connection.on('disconnected', () => {
        console.warn('[Database] MongoDB connection disconnected.');
        this._isConnected = false;
      });

      return conn;
    } catch (error) {
      console.error('[Database] MongoDB Initial Connection Failed:', error.message);
      if (env.isProduction) {
        process.exit(1);
      }
      console.warn('[Database] Running in disconnected development mode (endpoints requiring live Mongo will report DB connection status).');
    }
  }

  async disconnect() {
    if (this._isConnected) {
      await mongoose.disconnect();
      this._isConnected = false;
      console.log('[Database] MongoDB disconnected cleanly.');
    }
  }

  isConnected() {
    return this._isConnected && mongoose.connection.readyState === 1;
  }
}

export const db = new Database();
export default db;
