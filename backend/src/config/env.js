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
    .map((origin) => origin?.trim())
    .filter(Boolean);

  if (configured.length > 0) {
    return [...new Set(configured)];
  }

  return ['http://localhost:5173', 'http://localhost:5174'];
};

const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigins: parseOrigins(),
};

export default env;
