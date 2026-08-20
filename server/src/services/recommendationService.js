import { PriceAlert } from '../models/PriceAlert.js';
import { Favorite } from '../models/Favorite.js';
import { Game } from '../models/Game.js';

export class RecommendationService {
  /**
   * Extrai o perfil de preferências do usuário contabilizando a frequência ponderada de tags e gêneros.
   */
  static extractUserPreferences(favoritedGames) {
    const tagWeights = new Map();
    const genreWeights = new Map();

    favoritedGames.forEach((game) => {
      // Gêneros possuem peso 2
      game.genres?.forEach((genre) => {
        const slug = genre.slug || genre.name?.toLowerCase();
        if (slug) {
          genreWeights.set(slug, (genreWeights.get(slug) || 0) + 2);
        }
      });

      // Tags possuem peso 1
      game.tags?.forEach((tag) => {
        const slug = tag.slug || tag.name?.toLowerCase();
        if (slug) {
          tagWeights.set(slug, (tagWeights.get(slug) || 0) + 1);
        }
      });
    });

    return { tagWeights, genreWeights };
  }

  /**
   * Calcula a pontuação de afinidade de um jogo candidato.
   */
  static calculateGameAffinityScore(candidateGame, tagWeights, genreWeights) {
    let score = 0;
    const matchingGenres = [];
    const matchingTags = [];

    candidateGame.genres?.forEach((genre) => {
      const slug = genre.slug || genre.name?.toLowerCase();
      if (genreWeights.has(slug)) {
        score += genreWeights.get(slug);
        matchingGenres.push(genre.name);
      }
    });

    candidateGame.tags?.forEach((tag) => {
      const slug = tag.slug || tag.name?.toLowerCase();
      if (tagWeights.has(slug)) {
        score += tagWeights.get(slug);
        matchingTags.push(tag.name);
      }
    });

    if (candidateGame.rating) {
      score += candidateGame.rating * 0.5;
    }

    return {
      score: Number(score.toFixed(2)),
      matchReasons: {
        genres: matchingGenres,
        tags: matchingTags.slice(0, 5),
      },
    };
  }

  /**
   * Retorna os jogos recomendados para o usuário.
   */
  static async getRecommendationsForUser(userId, limit = 12) {
    // 1. Busca tanto os jogos explicitamente favoritados quanto com alerta
    const [userFavorites, userAlerts] = await Promise.all([
      Favorite.find({ user: userId }).populate('game').lean(),
      PriceAlert.find({ user: userId }).populate('game').lean(),
    ]);

    // Combina e deduplica os jogos conhecidos do usuário
    const knownGamesMap = new Map();
    (userFavorites || []).forEach((fav) => {
      if (fav.game?._id) knownGamesMap.set(fav.game._id.toString(), fav.game);
    });
    (userAlerts || []).forEach((alert) => {
      if (alert.game?._id) knownGamesMap.set(alert.game._id.toString(), alert.game);
    });

    const userGames = Array.from(knownGamesMap.values());

    // Se o usuário não favoritou nada, retorna os mais bem avaliados como fallback
    if (userGames.length === 0) {
      const topGames = await Game.find().sort({ rating: -1 }).limit(limit).lean();
      return {
        profileSummary: { totalFavorites: 0, topGenres: [], topTags: [] },
        recommendations: topGames.map((game) => ({
          ...game,
          affinityScore: game.rating || 0,
          matchReasons: { genres: [], tags: [] },
        })),
      };
    }

    const knownGameIds = userGames.map((g) => g._id);

    // 2. Extrai os pesos de tags e gêneros
    const { tagWeights, genreWeights } = this.extractUserPreferences(userGames);

    // Identifica top 5 gêneros e top 8 tags para estatísticas e query
    const sortedGenres = Array.from(genreWeights.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([slug, count]) => ({ slug, count }));

    const sortedTags = Array.from(tagWeights.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([slug, count]) => ({ slug, count }));

    const topGenreSlugs = sortedGenres.slice(0, 5).map((g) => g.slug);
    const topTagSlugs = sortedTags.slice(0, 10).map((t) => t.slug);

    // 3. Busca candidatos no banco que tenham pelo menos uma das tags/gêneros favoritos
    let candidateGames = await Game.find({
      _id: { $nin: knownGameIds },
      $or: [
        { 'genres.slug': { $in: topGenreSlugs } },
        { 'tags.slug': { $in: topTagSlugs } },
      ],
    }).lean();

    // Se houver poucos candidatos no banco, busca novos títulos similares na RAWG
    if (candidateGames.length < limit) {
      try {
        const { RawgService } = await import('./rawgService.js');
        const rawgSearchQuery = topGenreSlugs[0] || topTagSlugs[0] || '';
        if (rawgSearchQuery) {
          const rawgResults = await RawgService.searchGames(rawgSearchQuery, 1, 20);
          const rawgGames = rawgResults.results || [];
          
          // Re-consulta o banco para incluir os novos jogos inseridos
          candidateGames = await Game.find({
            _id: { $nin: knownGameIds },
            $or: [
              { 'genres.slug': { $in: topGenreSlugs } },
              { 'tags.slug': { $in: topTagSlugs } },
            ],
          }).lean();
        }
      } catch (err) {
        console.warn('[Recommendation Service] Aviso ao buscar novos títulos similares:', err.message);
      }
    }

    // 4. Ranqueia todos os candidatos por pontuação de afinidade
    let scoredGames = candidateGames
      .map((game) => {
        const { score, matchReasons } = this.calculateGameAffinityScore(
          game,
          tagWeights,
          genreWeights
        );
        return {
          ...game,
          affinityScore: score,
          matchReasons,
        };
      })
      .filter((game) => game.affinityScore > 0)
      .sort((a, b) => b.affinityScore - a.affinityScore)
      .slice(0, limit);

    // Se ainda não tiver recomendações suficientes, busca mais jogos com base no gênero principal
    if (scoredGames.length < 4) {
      try {
        const { RawgService } = await import('./rawgService.js');
        const primarySearch = topGenreSlugs[0] || topTagSlugs[0] || 'action';
        const rawgResults = await RawgService.searchGames(primarySearch, 1, 20);
        const newDbGames = rawgResults.results || [];

        const freshScored = newDbGames
          .filter((g) => !knownGameIds.some((kId) => kId.toString() === (g._id || '').toString()))
          .map((game) => {
            const { score, matchReasons } = this.calculateGameAffinityScore(
              game,
              tagWeights,
              genreWeights
            );
            return {
              ...game,
              affinityScore: score > 0 ? score : (game.rating || 4.0),
              matchReasons,
            };
          })
          .sort((a, b) => b.affinityScore - a.affinityScore);

        // Mescla sem duplicatas
        const existingIds = new Set(scoredGames.map((g) => g._id?.toString()));
        for (const fg of freshScored) {
          if (!existingIds.has(fg._id?.toString()) && scoredGames.length < limit) {
            scoredGames.push(fg);
            existingIds.add(fg._id?.toString());
          }
        }
      } catch (err) {
        console.warn('[Recommendation Fallback Error]', err.message);
      }
    }

    return {
      profileSummary: {
        totalFavorites: userGames.length,
        topGenres: sortedGenres.slice(0, 4),
        topTags: sortedTags.slice(0, 6),
      },
      recommendations: scoredGames,
    };
  }
}
