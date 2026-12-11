import env from '../config/env.js';

export function getHealth(_req, res) {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'eyob-portfolio-backend',
    environment: env.nodeEnv,
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
}
