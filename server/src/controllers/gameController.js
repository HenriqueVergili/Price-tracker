import { RawgService } from '../services/rawgService.js';
import { Game } from '../models/Game.js';

export class GameController {
  /**
   * Busca jogos na API RAWG com paginação e termo de busca.
   * Salva no cache MongoDB automaticamente.
   */
  static async searchGames(req, res, next) {
    try {
      const { search = '', page = 1, pageSize = 20 } = req.query;
      const data = await RawgService.searchGames(search, Number(page), Number(pageSize));
      res.json({ success: true, ...data });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtém detalhes de um jogo por RAWG ID.
   */
  static async getGameDetails(req, res, next) {
    try {
      const { rawgId } = req.params;
      const game = await RawgService.getGameById(Number(rawgId));
      if (!game) {
        return res.status(404).json({ success: false, message: 'Jogo não encontrado' });
      }
      res.json({ success: true, data: game });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Lista todos os jogos armazenados no catálogo local.
   */
  static async getLocalCatalog(req, res, next) {
    try {
      const games = await Game.find().sort({ rating: -1 }).limit(50);
      res.json({ success: true, data: games });
    } catch (error) {
      next(error);
    }
  }
}
