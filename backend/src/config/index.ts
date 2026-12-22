import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const DEFAULT_SECRET = /^(your-super-secret|dev-jwt|change|replace|example|secret)/i;

// In production the JWT secrets must be explicitly set to strong, non-placeholder values.
function requireSecret(name: 'JWT_SECRET' | 'JWT_REFRESH_SECRET', devFallback: string): string {
  const v = process.env[name];
  if (process.env.NODE_ENV === 'production') {
    if (!v || v.length < 32 || DEFAULT_SECRET.test(v)) {
      throw new Error(`${name} must be set to a random value of at least 32 characters in production`);
    }
    return v;
  }
  return v || devFallback;
}

export const config = {
  // Server
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Database
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/smartstock',
  mongoTestUri: process.env.MONGODB_TEST_URI || 'mongodb://localhost:27017/smartstock_test',
  
  // Redis
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  
  // JWT
  jwtSecret: requireSecret('JWT_SECRET', 'dev-only-jwt-secret-do-not-use-in-production'),
  jwtRefreshSecret: requireSecret('JWT_REFRESH_SECRET', 'dev-only-refresh-secret-do-not-use-in-production'),
  jwtExpire: process.env.JWT_EXPIRE || '24h',
  jwtRefreshExpire: process.env.JWT_REFRESH_EXPIRE || '7d',
  
  // Cloudinary
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },
  
  // Email
  smtp: {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },
  
  // Rate Limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10), // 15 minutes
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
  },
  
  // CORS
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  
  // File Upload
  maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760', 10), // 10MB
  uploadPath: process.env.UPLOAD_PATH || './uploads',
};