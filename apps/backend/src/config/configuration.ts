import { registerAs } from '@nestjs/config';

export default registerAs('config', () => ({
  app: {
    name: process.env.APP_NAME || 'LegalMate API',
    env: process.env.NODE_ENV || 'development',
    port: Number(process.env.PORT) || 3000,
    frontendUrl: process.env.FRONTEND_URL,
  },

  database: {
    url: process.env.DATABASE_URL,
  },

  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,

    refreshSecret: process.env.JWT_REFRESH_SECRET,
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
  },
}));    