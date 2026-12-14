import crypto from 'crypto';

const isProduction = process.env.NODE_ENV === 'production';
let developmentJwtSecret;

export const config = {
  isProduction,
  port: Number.parseInt(process.env.PORT || '5001', 10),
  mongoUri: process.env.MONGO_URI || (isProduction ? null : 'mongodb://127.0.0.1:27017/threadline'),
  corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  trustProxy: process.env.TRUST_PROXY === 'true',
};

export function getGoogleOAuthConfig() {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  const redirectUri = process.env.GOOGLE_OAUTH_REDIRECT_URI?.trim();
  const frontendUrl = process.env.FRONTEND_URL?.trim() || config.corsOrigins[0];

  if (!clientId || !clientSecret || !redirectUri || !frontendUrl) return null;

  try {
    const callback = new URL(redirectUri);
    const frontend = new URL(frontendUrl);
    const validProtocol = (url) => url.protocol === 'https:' || (!isProduction && url.protocol === 'http:');
    if (!validProtocol(callback) || !validProtocol(frontend)) return null;

    return {
      clientId,
      clientSecret,
      redirectUri: callback.toString(),
      frontendUrl: frontend.toString(),
    };
  } catch {
    return null;
  }
}

/**
 * Production always requires an explicit secret. Local development receives an
 * in-memory secret so a forgotten .env file can never result in a published,
 * predictable signing key. Tokens intentionally expire after a server restart.
 */
export function getJwtSecret() {
  if (process.env.JWT_SECRET?.trim()) return process.env.JWT_SECRET.trim();

  if (isProduction) {
    throw new Error('JWT_SECRET must be configured in production.');
  }

  if (!developmentJwtSecret) {
    developmentJwtSecret = crypto.randomBytes(48).toString('hex');
    console.warn('[Config] JWT_SECRET is not set; using an ephemeral development secret.');
  }

  return developmentJwtSecret;
}

export function validateEnvironment() {
  const missing = [];

  if (!config.mongoUri) missing.push('MONGO_URI');
  if (isProduction && !process.env.JWT_SECRET?.trim()) missing.push('JWT_SECRET');

  if (missing.length > 0) {
    throw new Error(`Missing required production environment variable(s): ${missing.join(', ')}`);
  }
}
