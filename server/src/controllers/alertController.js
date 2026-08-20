import { PriceAlert } from '../models/PriceAlert.js';
import { Game } from '../models/Game.js';
import { PriceCheckService } from '../services/priceCheckService.js';

export class AlertController {
  /**
   * Cria ou atualiza um alerta de preço (favorita o jogo).
   */
  static async createOrUpdateAlert(req, res, next) {
    try {
      const { userId, gameId, targetPrice } = req.body;

      if (!userId || !gameId || targetPrice === undefined) {
        return res.status(400).json({
          success: false,
          message: 'userId, gameId e targetPrice são obrigatórios',
        });
      }

      const game = await Game.findById(gameId);
      if (!game) {
        return res.status(404).json({ success: false, message: 'Jogo não encontrado no banco' });
      }

      const alert = await PriceAlert.findOneAndUpdate(
        { user: userId, game: gameId },
        {
          targetPrice: Number(targetPrice),
          initialPrice: game.currentPrice,
          isActive: true,
          isTriggered: game.currentPrice <= Number(targetPrice),
        },
        { upsert: true, new: true }
      ).populate('game');

      res.status(201).json({
        success: true,
        message: 'Jogo adicionado aos favoritos e alerta de preço configurado!',
        data: alert,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Lista todos os alertas e favoritos de um usuário.
   */
  static async getUserAlerts(req, res, next) {
    try {
      const { userId } = req.params;
      const alerts = await PriceAlert.find({ user: userId })
        .populate('game')
        .sort({ createdAt: -1 });

      res.json({ success: true, data: alerts });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Remove um jogo dos favoritos / desativa o alerta.
   */
  static async removeAlert(req, res, next) {
    try {
      const { id } = req.params;
      const deleted = await PriceAlert.findByIdAndDelete(id);

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Alerta não encontrado' });
      }

      res.json({ success: true, message: 'Jogo removido dos favoritos' });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Força uma execução manual da checagem de preços para testes e demonstrações.
   */
  static async triggerManualPriceCheck(req, res, next) {
    try {
      const result = await PriceCheckService.checkAllPriceAlerts();
      res.json({
        success: true,
        message: 'Rotina de checagem de preços executada com sucesso',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}
