import React from 'react';
import { SearchBar } from '../components/SearchBar/SearchBar';
import { GameCard } from '../components/GameCard/GameCard';
import { Loader2, AlertCircle, Sparkles } from 'lucide-react';

export function HomePage({
  games,
  loading,
  error,
  query,
  setQuery,
  alertsHook,
  favoritesHook,
  onOpenAlertModal,
  onToggleFavorite,
}) {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-4 pb-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> Steam Prices + RAWG Engine
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Encontre seus jogos favoritos pelo <span className="text-indigo-400">melhor preço</span>
        </h2>
        <p className="text-slate-400 text-sm md:text-base">
          Favorite jogos para receber recomendações por tags similares e crie alertas para ser notificado por e-mail quando o preço cair na Steam.
        </p>

        {/* Search Bar */}
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {/* Error state */}
      {error && (
        <div className="max-w-md mx-auto p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-center gap-3 text-rose-400 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-indigo-400">
          <Loader2 className="w-8 h-8 animate-spin" />
          <p className="text-sm text-slate-400">Buscando jogos na RAWG & Steam...</p>
        </div>
      )}

      {/* Games Grid */}
      {!loading && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-200">
              {query ? `Resultados para "${query}"` : 'Jogos em Destaque'}
            </h3>
            <span className="text-xs text-slate-400 font-medium">
              {games.length} jogos exibidos
            </span>
          </div>

          {games.length === 0 ? (
            <div className="text-center py-16 glass-panel rounded-2xl">
              <p className="text-slate-400 text-sm">Nenhum jogo encontrado para esta busca.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {games.map((game) => (
                <GameCard
                  key={game.rawgId || game._id}
                  game={game}
                  isFavorited={favoritesHook?.isFavorited(game._id) || favoritesHook?.isFavorited(game.rawgId)}
                  alert={alertsHook?.getAlertForGame(game._id) || alertsHook?.getAlertForGame(game.rawgId)}
                  onFavoriteClick={onToggleFavorite}
                  onOpenAlertModal={onOpenAlertModal}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
