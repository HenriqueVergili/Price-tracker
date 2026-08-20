import cron from 'node-cron';
import { PriceCheckService } from '../services/priceCheckService.js';

/**
 * Inicializa o Cron Job para monitoramento de preços.
 * Por padrão, roda todos os dias à meia-noite (0 0 * * *).
 * Também disponibilizamos execução a cada 30 minutos ou sob demanda para testes.
 */
export const initPriceCron = () => {
  // Executa diariamente à meia-noite no fuso horário do servidor
  const scheduleExpression = '0 0 * * *';

  cron.schedule(scheduleExpression, async () => {
    console.log('[Cron Job] Executando rotina diária de checagem de preços...');
    try {
      await PriceCheckService.checkAllPriceAlerts();
    } catch (error) {
      console.error('[Cron Job Error] Erro ao executar job de preços:', error.message);
    }
  });

  console.log(`[Cron Job] Agendador de verificação de preços iniciado (${scheduleExpression}).`);
};
