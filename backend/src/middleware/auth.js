import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import Admin from '../models/Admin.js';

export async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authentication required.' });
    }

    const token = authHeader.slice(7).trim();
    if (!token || !env.jwtSecret) {
      return res.status(401).json({ message: 'Invalid or expired authentication token.' });
    }

    const decoded = jwt.verify(token, env.jwtSecret);
    if (decoded.purpose && decoded.purpose !== 'auth') {
      return res.status(401).json({ message: 'Two-factor authentication verification required.' });
    }

    const admin = await Admin.findById(decoded.sub).select('-passwordHash');
    if (!admin) {
      return res.status(401).json({ message: 'Account no longer exists.' });
    }

    req.admin = admin;
    return next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Session expired. Please sign in again.' });
    }
    return res.status(401).json({ message: 'Invalid authentication token.' });
  }
}

export function requireAdmin(req, res, next) {
  if (!req.admin || req.admin.role !== 'admin') {
    return res.status(403).json({ message: 'Admin privileges required.' });
  }
  return next();
}
