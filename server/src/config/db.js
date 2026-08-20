import mongoose from 'mongoose';
import { ENV } from './env.js';

let cachedConnection = null;

export const connectDB = async () => {
  if (cachedConnection && mongoose.connection.readyState >= 1) {
    return cachedConnection;
  }

  try {
    const conn = await mongoose.connect(ENV.MONGODB_URI, {
      bufferCommands: false,
    });
    cachedConnection = conn;
    console.log(`[Database] MongoDB conectado com sucesso: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`[Database Error] Falha ao conectar ao MongoDB: ${error.message}`);
    if (process.env.NODE_ENV !== 'production') {
      // Não derruba o processo no Serverless
      console.warn('[Database Warning] Continuando sem conexão ativa do MongoDB');
    }
  }
};
