import React from 'react';
import { Sparkles, Tags, Compass, Loader2 } from 'lucide-react';
import { GameCard } from '../components/GameCard/GameCard';

export function RecommendationsPage({
  recommendations,
  profileSummary,
  loading,
  favoritesHook,
  alertsHook,
  onToggleFavorite,
  onOpenAlertModal,
}) {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header & Stats Banner */}
      <div className="glass-panel p-6 rounded-3xl space-y-5 border border-indigo-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-bold border border-cyan-500/30">
              <Sparkles className="w-3.5 h-3.5" /> Motor Baseado em Tags & Gêneros
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">
              Jogos Recomendados Para Você
            </h2>
            <p className="text-slate-400 text-sm">
              Algoritmo de relevância que cruza as tags dos seus jogos favoritos para sugerir novos títulos similares.
            </p>
          </div>
        </div>

        {/* Profile Affinity Stats */}
        {profileSummary && profileSummary.totalFavorites > 0 && (
          <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-indigo-400" /> Seus Top Gêneros
              </span>
              <div className="flex flex-wrap gap-2">
                {profileSummary.topGenres.map((genre) => (
                  <span
                    key={genre.slug}
                    className="px-2.5 py-1 bg-indigo-900/40 text-indigo-300 text-xs rounded-lg border border-indigo-700/50 font-medium"
                  >
                    {genre.slug} ({genre.count}x)
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Tags className="w-3.5 h-3.5 text-cyan-400" /> Suas Top Tags
              </span>
              <div className="flex flex-wrap gap-2">
                {profileSummary.topTags.map((tag) => (
                  <span
                    key={tag.slug}
                    className="px-2.5 py-1 bg-cyan-950/40 text-cyan-300 text-xs rounded-lg border border-cyan-800/40 font-medium"
                  >
                    #{tag.slug} ({tag.count}x)
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recommendations Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-cyan-400">
          <Loader2 className="w-8 h-8 animate-spin" />
          <p className="text-sm text-slate-400">Processando afinidade das tags...</p>
        </div>
      ) : recommendations.length === 0 ? (
        <div className="text-center py-20 glass-panel rounded-2xl space-y-3">
          <p className="text-slate-300 font-medium">Nenhuma recomendação disponível no momento.</p>
          <p className="text-xs text-slate-500">
            Favorite jogos no catálogo clicando no ❤️ para que o motor calibre seus gostos!
          </p>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-200">
              Sugestões Ordenadas por Afinidade
            </h3>
            <span className="text-xs text-slate-400">
              {recommendations.length} sugestões calculadas
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {recommendations.map((game) => (
              <GameCard
                key={game._id || game.rawgId}
                game={game}
                isFavorited={favoritesHook?.isFavorited(game._id) || favoritesHook?.isFavorited(game.rawgId)}
                alert={alertsHook?.getAlertForGame(game._id) || alertsHook?.getAlertForGame(game.rawgId)}
                showScore={true}
                onFavoriteClick={onToggleFavorite}
                onOpenAlertModal={onOpenAlertModal}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
