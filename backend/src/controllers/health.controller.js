import env from '../config/env.js';
import { getDatabaseStatus } from '../config/db.js';

export function getHealth(req, res) {
  const db = getDatabaseStatus();

  res.status(200).json({
    status: 'ok',
    service: 'eyob-portfolio-backend',
    environment: env.nodeEnv,
    database: db,
    timestamp: new Date().toISOString(),
  });
}
