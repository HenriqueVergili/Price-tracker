import { RecommendationService } from '../services/recommendationService.js';

export class RecommendationController {
  /**
   * Retorna os jogos recomendados baseados na contagem e afinidade de tags dos favoritos do usuário.
   */
  static async getRecommendations(req, res, next) {
    try {
      const { userId } = req.params;
      const { limit = 12 } = req.query;

      if (!userId) {
        return res.status(400).json({ success: false, message: 'ID do usuário é obrigatório' });
      }

      const recommendationsData = await RecommendationService.getRecommendationsForUser(
        userId,
        Number(limit)
      );

      res.json({
        success: true,
        data: recommendationsData,
      });
    } catch (error) {
      next(error);
    }
  }
}
