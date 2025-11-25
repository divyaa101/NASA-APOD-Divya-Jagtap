import dotenv from 'dotenv';
dotenv.config();

export const config = {
  nasaApiKey: process.env.NASA_API_KEY || 'DEMO_KEY',
  nasaApiBaseUrl: 'https://api.nasa.gov',
  port: parseInt(process.env.PORT || '3001', 10),
  cacheTTL: parseInt(process.env.CACHE_TTL || '3600', 10),
  cacheMaxKeys: parseInt(process.env.CACHE_MAX_KEYS || '100', 10),
};
