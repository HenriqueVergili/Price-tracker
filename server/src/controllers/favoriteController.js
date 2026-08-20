import { Favorite } from '../models/Favorite.js';
import { Game } from '../models/Game.js';

export class FavoriteController {
  /**
   * Lista todos os jogos favoritados por um usuário.
   */
  static async getUserFavorites(req, res, next) {
    try {
      const { userId } = req.params;
      const favorites = await Favorite.find({ user: userId })
        .populate('game')
        .sort({ createdAt: -1 });

      res.json({ success: true, data: favorites });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Alterna o estado de favorito de um jogo (toggle 1-clique).
   */
  static async toggleFavorite(req, res, next) {
    try {
      const { userId, gameId } = req.body;

      if (!userId || !gameId) {
        return res.status(400).json({
          success: false,
          message: 'userId e gameId são obrigatórios',
        });
      }

      const game = await Game.findById(gameId);
      if (!game) {
        return res.status(404).json({ success: false, message: 'Jogo não encontrado' });
      }

      const existing = await Favorite.findOne({ user: userId, game: gameId });

      if (existing) {
        await Favorite.findByIdAndDelete(existing._id);
        return res.json({
          success: true,
          isFavorited: false,
          message: `"${game.name}" removido dos seus favoritos.`,
        });
      } else {
        const favorite = await Favorite.create({ user: userId, game: gameId });
        return res.status(201).json({
          success: true,
          isFavorited: true,
          data: favorite,
          message: `"${game.name}" adicionado aos seus favoritos!`,
        });
      }
    } catch (error) {
      next(error);
    }
  }
}
