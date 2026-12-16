import { getDatabaseStatus } from '../config/db.js';

export function requireDatabase(req, res, next) {
  const db = getDatabaseStatus();
  if (!db.connected) {
    return res.status(503).json({
      message: 'Database is currently unavailable. Please ensure MongoDB is running.',
    });
  }
  return next();
}
