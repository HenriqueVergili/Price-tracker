import axios from 'axios';
import { ENV } from '../config/env.js';
import { Game } from '../models/Game.js';
import { SteamService } from './steamService.js';

const RAWG_BASE_URL = 'https://api.rawg.io/api';

// Dataset de fallback com jogos populares e tags ricas para demonstração imediata caso a chave não esteja configurada
const MOCK_GAMES = [
  {
    rawgId: 3272,
    name: 'Red Dead Redemption 2',
    slug: 'red-dead-redemption-2',
    backgroundImage: 'https://media.rawg.io/media/games/511/5118aff50f404d293c685d140de81b64.jpg',
    rating: 4.68,
    released: '2018-10-26',
    genres: [
      { id: 4, name: 'Action', slug: 'action' },
      { id: 3, name: 'Adventure', slug: 'adventure' },
    ],
    tags: [
      { id: 31, name: 'Singleplayer', slug: 'singleplayer' },
      { id: 40836, name: 'Open World', slug: 'open-world' },
      { id: 7, name: 'Multiplayer', slug: 'multiplayer' },
      { id: 13, name: 'Atmospheric', slug: 'atmospheric' },
      { id: 122, name: 'Western', slug: 'western' },
      { id: 118, name: 'Story Rich', slug: 'story-rich' },
    ],
    currentPrice: 89.90,
  },
  {
    rawgId: 3328,
    name: 'The Witcher 3: Wild Hunt',
    slug: 'the-witcher-3-wild-hunt',
    backgroundImage: 'https://media.rawg.io/media/games/618/618c2031a0709d77b614e6f5d593ca3b.jpg',
    rating: 4.66,
    released: '2015-05-18',
    genres: [
      { id: 5, name: 'RPG', slug: 'role-playing-games-rpg' },
      { id: 4, name: 'Action', slug: 'action' },
    ],
    tags: [
      { id: 40836, name: 'Open World', slug: 'open-world' },
      { id: 64, name: 'Action-RPG', slug: 'action-rpg' },
      { id: 118, name: 'Story Rich', slug: 'story-rich' },
      { id: 31, name: 'Singleplayer', slug: 'singleplayer' },
      { id: 106, name: 'Fantasy', slug: 'fantasy' },
    ],
    currentPrice: 39.99,
  },
  {
    rawgId: 58175,
    name: 'Elden Ring',
    slug: 'elden-ring',
    backgroundImage: 'https://media.rawg.io/media/games/b29/b2931562d9e0c07d6d72238b0d6f30be.jpg',
    rating: 4.52,
    released: '2022-02-25',
    genres: [
      { id: 5, name: 'RPG', slug: 'role-playing-games-rpg' },
      { id: 4, name: 'Action', slug: 'action' },
    ],
    tags: [
      { id: 64, name: 'Action-RPG', slug: 'action-rpg' },
      { id: 40836, name: 'Open World', slug: 'open-world' },
      { id: 40847, name: 'Dark Fantasy', slug: 'dark-fantasy' },
      { id: 24, name: 'Difficult', slug: 'difficult' },
      { id: 7, name: 'Multiplayer', slug: 'multiplayer' },
      { id: 106, name: 'Fantasy', slug: 'fantasy' },
    ],
    currentPrice: 199.90,
  },
  {
    rawgId: 41494,
    name: 'Cyberpunk 2077',
    slug: 'cyberpunk-2077',
    backgroundImage: 'https://media.rawg.io/media/games/26d/26d44377d59b077516ec50f73dd778ac.jpg',
    rating: 4.15,
    released: '2020-12-10',
    genres: [
      { id: 5, name: 'RPG', slug: 'role-playing-games-rpg' },
      { id: 4, name: 'Action', slug: 'action' },
      { id: 2, name: 'Shooter', slug: 'shooter' },
    ],
    tags: [
      { id: 40836, name: 'Open World', slug: 'open-world' },
      { id: 118, name: 'Story Rich', slug: 'story-rich' },
      { id: 40845, name: 'Sci-fi', slug: 'sci-fi' },
      { id: 31, name: 'Singleplayer', slug: 'singleplayer' },
      { id: 64, name: 'Action-RPG', slug: 'action-rpg' },
    ],
    currentPrice: 99.90,
  },
  {
    rawgId: 58550,
    name: 'Lost Ark',
    slug: 'lost-ark',
    backgroundImage: 'https://media.rawg.io/media/games/98c/98c877d6865d0477f2320e6a96f3f01e.jpg',
    rating: 3.8,
    released: '2022-02-11',
    genres: [
      { id: 5, name: 'RPG', slug: 'role-playing-games-rpg' },
      { id: 4, name: 'Action', slug: 'action' },
      { id: 59, name: 'Massively Multiplayer', slug: 'massively-multiplayer' },
    ],
    tags: [
      { id: 64, name: 'Action-RPG', slug: 'action-rpg' },
      { id: 7, name: 'Multiplayer', slug: 'multiplayer' },
      { id: 40843, name: 'MMORPG', slug: 'mmorpg' },
      { id: 106, name: 'Fantasy', slug: 'fantasy' },
      { id: 18, name: 'Co-op', slug: 'co-op' },
    ],
    currentPrice: 0.00,
  },
  {
    rawgId: 5286,
    name: 'Tomb Raider (2013)',
    slug: 'tomb-raider',
    backgroundImage: 'https://media.rawg.io/media/games/021/021c4e21a1824d2526f925edd63246bb.jpg',
    rating: 4.05,
    released: '2013-03-05',
    genres: [
      { id: 4, name: 'Action', slug: 'action' },
      { id: 3, name: 'Adventure', slug: 'adventure' },
    ],
    tags: [
      { id: 31, name: 'Singleplayer', slug: 'singleplayer' },
      { id: 118, name: 'Story Rich', slug: 'story-rich' },
      { id: 13, name: 'Atmospheric', slug: 'atmospheric' },
    ],
    currentPrice: 15.00,
  },
  {
    rawgId: 28,
    name: 'Red Dead Redemption',
    slug: 'red-dead-redemption',
    backgroundImage: 'https://media.rawg.io/media/games/686/68690f124f21076e288b60c429e82e85.jpg',
    rating: 4.4,
    released: '2010-05-18',
    genres: [
      { id: 4, name: 'Action', slug: 'action' },
      { id: 3, name: 'Adventure', slug: 'adventure' },
    ],
    tags: [
      { id: 40836, name: 'Open World', slug: 'open-world' },
      { id: 122, name: 'Western', slug: 'western' },
      { id: 118, name: 'Story Rich', slug: 'story-rich' },
    ],
    currentPrice: 119.00,
  },
  {
    rawgId: 4200,
    name: 'Portal 2',
    slug: 'portal-2',
    backgroundImage: 'https://media.rawg.io/media/games/2ba/2bac0e87cf45e5b508f227d8564f6052.jpg',
    rating: 4.62,
    released: '2011-04-18',
    genres: [
      { id: 2, name: 'Shooter', slug: 'shooter' },
      { id: 7, name: 'Puzzle', slug: 'puzzle' },
    ],
    tags: [
      { id: 31, name: 'Singleplayer', slug: 'singleplayer' },
      { id: 18, name: 'Co-op', slug: 'co-op' },
      { id: 40845, name: 'Sci-fi', slug: 'sci-fi' },
      { id: 13, name: 'Atmospheric', slug: 'atmospheric' },
    ],
    currentPrice: 24.99,
  },
  {
    rawgId: 69,
    name: 'Baldur\'s Gate 3',
    slug: 'baldurs-gate-3',
    backgroundImage: 'https://media.rawg.io/media/games/699/69925f470559f8e77c4422409070df75.jpg',
    rating: 4.75,
    released: '2023-08-03',
    genres: [
      { id: 5, name: 'RPG', slug: 'role-playing-games-rpg' },
      { id: 10, name: 'Strategy', slug: 'strategy' },
    ],
    tags: [
      { id: 106, name: 'Fantasy', slug: 'fantasy' },
      { id: 118, name: 'Story Rich', slug: 'story-rich' },
      { id: 64, name: 'Action-RPG', slug: 'action-rpg' },
      { id: 7, name: 'Multiplayer', slug: 'multiplayer' },
    ],
    currentPrice: 199.99,
  }
];

export class RawgService {
  /**
   * Converte a resposta da RAWG no formato padronizado do nosso modelo Game.
   */
  static formatGameData(rawgGame) {
    const simulatedPrice = Number(((rawgGame.id % 50) + 19.99).toFixed(2));

    return {
      rawgId: rawgGame.id,
      name: rawgGame.name,
      slug: rawgGame.slug,
      backgroundImage: rawgGame.background_image || '',
      rating: rawgGame.rating || 0,
      released: rawgGame.released || '',
      genres: (rawgGame.genres || []).map((g) => ({
        id: g.id,
        name: g.name,
        slug: g.slug,
      })),
      tags: (rawgGame.tags || []).slice(0, 15).map((t) => ({
        id: t.id,
        name: t.name,
        slug: t.slug,
      })),
      currentPrice: simulatedPrice,
      lastPriceCheck: new Date(),
    };
  }

  /**
   * Sincroniza dados no MongoDB em lote (upsert).
   */
  static async upsertGamesToDB(gamesList) {
    try {
      const bulkOps = gamesList.map((gameData) => ({
        updateOne: {
          filter: { rawgId: gameData.rawgId },
          update: { $set: gameData },
          upsert: true,
        },
      }));

      if (bulkOps.length > 0) {
        await Game.bulkWrite(bulkOps);
      }

      const rawgIds = gamesList.map((g) => g.rawgId);
      return await Game.find({ rawgId: { $in: rawgIds } }).lean();
    } catch (err) {
      console.error('[DB Upsert Warning] Erro ao salvar cache no MongoDB:', err.message);
      return gamesList;
    }
  }

  /**
   * Busca jogos na API da RAWG ou recorre ao catálogo de fallback se a chave não estiver configurada.
   */
  static async searchGames(searchQuery = '', page = 1, pageSize = 20) {
    const hasValidKey = ENV.RAWG_API_KEY && !ENV.RAWG_API_KEY.includes('your_rawg_api_key');

    // Se temos uma chave válida, tenta chamar a RAWG
    if (hasValidKey) {
      try {
        const params = {
          key: ENV.RAWG_API_KEY,
          page,
          page_size: pageSize,
        };

        if (searchQuery.trim()) {
          params.search = searchQuery.trim();
        } else {
          params.ordering = '-added';
        }

        const response = await axios.get(`${RAWG_BASE_URL}/games`, { params, timeout: 6000 });
        const results = response.data.results || [];
        const formattedGames = results.map(this.formatGameData);

        // Enriquece os dados dos jogos com preços oficiais da Steam
        const gamesWithPrices = await SteamService.enrichGamesWithSteamPrices(formattedGames);
        const dbGames = await this.upsertGamesToDB(gamesWithPrices);

        return {
          count: response.data.count,
          results: dbGames,
        };
      } catch (error) {
        console.warn(`[RAWG API Error] ${error.response?.data?.detail || error.message}. Usando catálogo fallback.`);
      }
    }

    // Fallback: busca nos dados locais / mock embutido
    console.log(`[RAWG Fallback] Servindo dados de demonstração para busca: "${searchQuery}"`);
    let filtered = MOCK_GAMES;
    if (searchQuery.trim()) {
      const term = searchQuery.toLowerCase().trim();
      filtered = MOCK_GAMES.filter(
        (g) =>
          g.name.toLowerCase().includes(term) ||
          g.tags.some((t) => t.name.toLowerCase().includes(term)) ||
          g.genres.some((genre) => genre.name.toLowerCase().includes(term))
      );
    }

    const fallbackWithPrices = await SteamService.enrichGamesWithSteamPrices(filtered);
    const dbGames = await this.upsertGamesToDB(fallbackWithPrices);

    return {
      count: dbGames.length,
      results: dbGames,
    };
  }

  /**
   * Obtém detalhes de um jogo por ID.
   */
  static async getGameById(rawgId) {
    try {
      let game = await Game.findOne({ rawgId });
      if (game) return game;

      const hasValidKey = ENV.RAWG_API_KEY && !ENV.RAWG_API_KEY.includes('your_rawg_api_key');
      if (hasValidKey) {
        const response = await axios.get(`${RAWG_BASE_URL}/games/${rawgId}`, {
          params: { key: ENV.RAWG_API_KEY },
          timeout: 6000,
        });
        const formatted = this.formatGameData(response.data);
        const [enriched] = await SteamService.enrichGamesWithSteamPrices([formatted]);
        return await Game.create(enriched);
      }

      const mock = MOCK_GAMES.find((g) => g.rawgId === Number(rawgId));
      if (mock) {
        const [enriched] = await SteamService.enrichGamesWithSteamPrices([mock]);
        return await Game.create(enriched);
      }

      return null;
    } catch (error) {
      console.error(`[RAWG Service Error] ${error.message}`);
      return null;
    }
  }
}
