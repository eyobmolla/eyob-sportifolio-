import env from './env.js';

const corsOptions = {
  origin(origin, callback) {
    // Allow requests without an Origin header (e.g., server-to-server, curl, health probes)
    if (!origin) {
      return callback(null, true);
    }

    if (env.corsOrigins.includes(origin)) {
      return callback(null, true);
    }

    const error = new Error(`CORS policy: origin '${origin}' is not allowed`);
    error.statusCode = 403;
    return callback(error);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

export default corsOptions;
