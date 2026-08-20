import axios from 'axios';

const STEAM_SEARCH_URL = 'https://store.steampowered.com/api/storesearch/';

// Cache em memória para evitar chamadas duplicadas frequentes à Steam
const steamPriceCache = new Map();
const CACHE_TTL_MS = 1000 * 60 * 60 * 6; // 6 horas

export class SteamService {
  /**
   * Limpa o nome do jogo para melhorar a precisão da busca na Steam
   */
  static cleanSearchQuery(title) {
    if (!title) return '';
    return title
      .replace(/[\u2122\u00AE\u00A9]/g, '') // remove ™, ®, ©
      .replace(/:\s*Definitive Edition/gi, '')
      .replace(/:\s*Enhanced Edition/gi, '')
      .replace(/\s*-\s*Remastered/gi, '')
      .replace(/\s*\(.*\)/g, '') // remove parênteses
      .trim();
  }

  /**
   * Consulta a API pública da Steam Storefront para obter preço em BRL (R$)
   */
  static async getSteamPriceByName(gameTitle) {
    if (!gameTitle) return null;

    const cacheKey = gameTitle.toLowerCase().trim();
    const cached = steamPriceCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return cached.data;
    }

    const searchQuery = this.cleanSearchQuery(gameTitle);

    try {
      const response = await axios.get(STEAM_SEARCH_URL, {
        params: {
          term: searchQuery || gameTitle,
          l: 'brazilian',
          cc: 'br',
        },
        timeout: 4000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        },
      });

      const items = response.data?.items || [];
      if (items.length === 0) {
        const fallback = {
          currentPrice: 49.99,
          initialPrice: 49.99,
          discountPercent: 0,
          steamAppId: null,
          steamUrl: null,
          isFree: false,
        };
        steamPriceCache.set(cacheKey, { data: fallback, timestamp: Date.now() });
        return fallback;
      }

      // Encontra a melhor correspondência (item do tipo "app")
      const matchedItem = items.find((item) => item.type === 'app') || items[0];

      let currentPrice = 0;
      let initialPrice = 0;
      let discountPercent = 0;
      let isFree = false;

      if (matchedItem.price) {
        // A Steam retorna os preços em centavos (ex: 27450 = R$ 274,50)
        currentPrice = Number((matchedItem.price.final / 100).toFixed(2));
        initialPrice = Number((matchedItem.price.initial / 100).toFixed(2));

        if (initialPrice > currentPrice && initialPrice > 0) {
          discountPercent = Math.round(((initialPrice - currentPrice) / initialPrice) * 100);
        }
      } else {
        // Se não tem bloco price, normalmente é Free-to-Play
        isFree = true;
        currentPrice = 0;
        initialPrice = 0;
      }

      const result = {
        currentPrice,
        initialPrice: initialPrice || currentPrice,
        discountPercent,
        steamAppId: matchedItem.id,
        steamUrl: `https://store.steampowered.com/app/${matchedItem.id}`,
        isFree,
      };

      steamPriceCache.set(cacheKey, { data: result, timestamp: Date.now() });
      return result;
    } catch (error) {
      console.warn(`[Steam Service Warning] Erro ao consultar preço de "${gameTitle}":`, error.message);
      
      const fallback = {
        currentPrice: 59.90,
        initialPrice: 59.90,
        discountPercent: 0,
        steamAppId: null,
        steamUrl: null,
        isFree: false,
      };
      return fallback;
    }
  }

  /**
   * Enriquece uma lista de jogos da RAWG com os preços e links da Steam em paralelo
   */
  static async enrichGamesWithSteamPrices(games) {
    if (!Array.isArray(games) || games.length === 0) return games;

    const enriched = await Promise.all(
      games.map(async (game) => {
        try {
          const steamData = await this.getSteamPriceByName(game.name);
          return {
            ...game,
            currentPrice: steamData.currentPrice,
            initialPrice: steamData.initialPrice,
            discountPercent: steamData.discountPercent,
            steamAppId: steamData.steamAppId,
            steamUrl: steamData.steamUrl,
            isFree: steamData.isFree,
            lastPriceCheck: new Date(),
          };
        } catch {
          return game;
        }
      })
    );

    return enriched;
  }
}
