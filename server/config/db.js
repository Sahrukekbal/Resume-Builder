import mongoose from 'mongoose';

/**
 * Connects to MongoDB Atlas using the MONGO_URI environment variable.
 * Keeps the server running with a clear warning if MONGO_URI is not configured yet.
 */
export async function connectDB() {
  const uri = process.env.MONGO_URI?.trim();

  if (!uri || uri.includes('<username>') || uri.includes('<password>')) {
    console.warn(
      '⚠️  MONGO_URI is not set in server/.env yet. Add your MongoDB Atlas connection string to enable database storage.'
    );
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      dbName: 'craftcv',
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`✅ MongoDB Atlas Connected: ${conn.connection.host} (db: ${conn.connection.name})`);
    return true;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    return false;
  }
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}
