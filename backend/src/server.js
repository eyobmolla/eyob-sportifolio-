import app from './app.js';
import { connectDatabase } from './config/db.js';
import env from './config/env.js';
import { seedDefaultPortfolio } from './utils/seedDefaultPortfolio.js';

async function startServer() {
  const dbConnected = await connectDatabase();
  if (dbConnected) {
    try {
      await seedDefaultPortfolio();
    } catch (error) {
      console.error('Failed to seed default portfolio data:', error.message);
    }
  } else {
    console.warn('Starting server without active MongoDB connection. Health endpoint remains available.');
  }

  app.listen(env.port, () => {
    console.log(`Backend server running in ${env.nodeEnv} mode on http://localhost:${env.port}`);
  });
}

startServer();
