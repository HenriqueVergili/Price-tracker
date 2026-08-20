import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/price_tracker',
  RAWG_API_KEY: process.env.RAWG_API_KEY || '',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  EMAIL: {
    HOST: process.env.EMAIL_HOST || 'smtp.ethereal.email',
    PORT: Number(process.env.EMAIL_PORT) || 587,
    USER: process.env.EMAIL_USER || '',
    PASS: process.env.EMAIL_PASS || '',
    FROM: process.env.EMAIL_FROM || '"Ink Ribbon Tracker" <alerts@pricetracker.com>',
  },
};
