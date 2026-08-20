import { PriceAlert } from '../models/PriceAlert.js';
import { Game } from '../models/Game.js';
import { emailService } from './emailService.js';

export class PriceCheckService {
  /**
   * Simula a variação de preço de mercado de um jogo (ou consulta via API real se disponível)
   */
  static simulatePriceFluctuation(currentPrice) {
    if (!currentPrice || currentPrice <= 0) return 49.99;
    // Variação de até -15% a +5% no preço
    const variationPercent = (Math.random() * 20 - 15) / 100;
    const newPrice = Math.max(9.99, currentPrice * (1 + variationPercent));
    return Number(newPrice.toFixed(2));
  }

  /**
   * Executa a rotina de verificação de preços para todos os alertas ativos no sistema.
   */
  static async checkAllPriceAlerts() {
    console.log(`[Price Check] Iniciando rotina de verificação de preços: ${new Date().toISOString()}`);

    try {
      const activeAlerts = await PriceAlert.find({ isActive: true })
        .populate('user')
        .populate('game');

      if (!activeAlerts || activeAlerts.length === 0) {
        console.log('[Price Check] Nenhum alerta ativo para monitorar.');
        return { totalChecked: 0, alertsTriggered: 0 };
      }

      let alertsTriggered = 0;

      for (const alert of activeAlerts) {
        const { user, game, targetPrice } = alert;
        if (!user || !game) continue;

        // Atualiza preço do jogo (simulação de flutuação de mercado)
        const updatedPrice = this.simulatePriceFluctuation(game.currentPrice);
        game.currentPrice = updatedPrice;
        game.lastPriceCheck = new Date();
        await game.save();

        // Checa se o preço atingiu ou ficou abaixo do alvo
        if (updatedPrice <= targetPrice && !alert.isTriggered) {
          console.log(`[Price Alert HIT] ${game.name} atingiu R$ ${updatedPrice} (Alvo: R$ ${targetPrice}) para ${user.email}`);

          // Envia o e-mail de alerta
          await emailService.sendPriceAlertEmail({
            userEmail: user.email,
            userName: user.name,
            gameName: game.name,
            currentPrice: updatedPrice,
            targetPrice: targetPrice,
            gameImage: game.backgroundImage,
          });

          // Atualiza status do alerta
          alert.isTriggered = true;
          alert.lastNotifiedAt = new Date();
          await alert.save();
          alertsTriggered++;
        }
      }

      console.log(`[Price Check Concluído] ${activeAlerts.length} alertas verificados, ${alertsTriggered} disparados.`);
      return { totalChecked: activeAlerts.length, alertsTriggered };
    } catch (error) {
      console.error(`[Price Check Error] Falha na rotina de verificação: ${error.message}`);
      throw error;
    }
  }
}
