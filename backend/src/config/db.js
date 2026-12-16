import mongoose from 'mongoose';
import env from './env.js';

let lastConnectionError = null;

export async function connectDatabase() {
  if (!env.mongodbUri) {
    lastConnectionError = 'MONGODB_URI is not configured';
    throw new Error(lastConnectionError);
  }

  if (/YOUR_URL_ENCODED_ATLAS_PASSWORD|<db_password>/i.test(env.mongodbUri)) {
    lastConnectionError = 'Replace the placeholder in MONGODB_URI with your URL-encoded Atlas database password';
    console.error(`MongoDB connection error: ${lastConnectionError}`);
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 5000,
    });
    lastConnectionError = null;
    console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
    return true;
  } catch (error) {
    lastConnectionError = error.message;
    console.error(`MongoDB connection error: ${error.message}`);
    return false;
  }
}

export function getDatabaseStatus() {
  const readyStateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  const state = mongoose.connection.readyState;
  return {
    status: readyStateMap[state] || 'unknown',
    connected: state === 1,
    error: state === 1 ? null : lastConnectionError,
  };
}
