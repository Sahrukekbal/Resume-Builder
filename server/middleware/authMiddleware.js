import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { isDatabaseConnected } from '../config/db.js';

/**
 * Protects private routes by verifying the JWT token from the Authorization header.
 * Also ensures MongoDB is connected before querying the database.
 */
export async function protect(req, res, next) {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      message: 'Database is not connected yet. Add MONGO_URI in server/.env.',
    });
  }

  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized. Please sign in.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-passwordHash');

    if (!user) {
      return res.status(401).json({ message: 'User account no longer exists.' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired session token.' });
  }
}
