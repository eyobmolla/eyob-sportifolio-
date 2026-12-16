import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const parseOrigins = () => {
  const configured = [
    process.env.PUBLIC_APP_URL,
    process.env.ADMIN_APP_URL,
    ...(process.env.CORS_ALLOWED_ORIGINS || '').split(','),
  ]
    .map((origin) => origin?.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  if (configured.length > 0) {
    return [...new Set(configured)];
  }

  return ['http://localhost:5173', 'http://localhost:5174'];
};

const nodeEnv = process.env.NODE_ENV || 'development';

const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv,
  corsOrigins: parseOrigins(),
  mongodbUri: process.env.MONGODB_URI?.trim() || 'mongodb://localhost:27017/eyob_portfolio',
  jwtSecret:
    process.env.JWT_SECRET?.trim() ||
    (nodeEnv === 'production' ? '' : 'dev-only-jwt-secret-change-in-production'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN?.trim() || '7d',
  adminEmail: process.env.ADMIN_EMAIL?.trim() || '',
  adminPassword: process.env.ADMIN_PASSWORD?.trim() || '',
  adminName: process.env.ADMIN_NAME?.trim() || 'Eyob Molla',
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME?.trim() || '',
    apiKey: process.env.CLOUDINARY_API_KEY?.trim() || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET?.trim() || '',
  },
};

export default env;
