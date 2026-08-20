import express from 'express';
import cors from 'cors';
import apiRouter from './routes/index.js';
import { errorHandler } from './middlewares/errorHandler.js';

export const createApp = () => {
  const app = express();

  // Middlewares essenciais
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Rota de Health Check
  app.get('/health', (req, res) => {
    res.json({
      status: 'online',
      service: 'Game Price Tracker API',
      timestamp: new Date().toISOString(),
    });
  });

  // Rotas da API
  app.use('/api', apiRouter);

  // Rota 404 para endpoints desconhecidos
  app.use((req, res) => {
    res.status(404).json({ success: false, message: `Rota ${req.originalUrl} não encontrada.` });
  });

  // Middleware global de erros
  app.use(errorHandler);

  return app;
};
