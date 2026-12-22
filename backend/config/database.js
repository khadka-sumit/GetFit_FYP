import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const dbName = process.env.MONGODB_DB || 'getfit_dev';
let pendingConnection;

export async function connectDatabase() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;

  pendingConnection ??= mongoose.connect(uri, {
    dbName,
    serverSelectionTimeoutMS: 2000,
  }).finally(() => { pendingConnection = undefined; });

  const instance = await pendingConnection;
  return instance.connection;
}

export function disconnectDatabase() {
  return mongoose.disconnect();
}
