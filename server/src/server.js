import { createApp } from './app.js';
import { connectDB } from './config/db.js';
import { ENV } from './config/env.js';
import { initPriceCron } from './jobs/priceCron.js';

const startServer = async () => {
  try {
    // 1. Conecta ao Banco de Dados
    await connectDB();

    // 2. Inicializa o aplicativo Express
    const app = createApp();

    // 3. Inicializa o Cron Job de preços
    initPriceCron();

    // 4. Inicia o servidor HTTP
    app.listen(ENV.PORT, () => {
      console.log(`=============================================`);
      console.log(`🚀 Ink Ribbon Tracker Server rodando na porta ${ENV.PORT}`);
      console.log(`🌐 API Base: http://localhost:${ENV.PORT}/api`);
      console.log(`🩺 Health Check: http://localhost:${ENV.PORT}/health`);
      console.log(`=============================================`);
    });
  } catch (error) {
    console.error('Falha crítica ao iniciar o servidor:', error.message);
    process.exit(1);
  }
};

startServer();
