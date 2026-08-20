import React from 'react';
import { Heart, Star, Bell, Sparkles, ExternalLink, Tag } from 'lucide-react';

export function GameCard({
  game,
  isFavorited,
  alert,
  onFavoriteClick,
  onOpenAlertModal,
  showScore = false,
}) {
  const genres = (game.genres || []).slice(0, 3);
  const tags = (game.tags || []).slice(0, 3);

  const hasDiscount = game.discountPercent > 0 && game.initialPrice > game.currentPrice;
  const isFreeGame = game.isFree || game.currentPrice === 0;

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col group relative">
      {/* Cover Image */}
      <div className="relative h-48 w-full bg-slate-800 overflow-hidden">
        {game.backgroundImage ? (
          <img
            src={game.backgroundImage}
            alt={game.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-600 bg-slate-900">
            Sem Imagem
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

        {/* Rating Badge */}
        {game.rating > 0 && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-amber-500/30 text-amber-400 text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            {game.rating.toFixed(1)}
          </div>
        )}

        {/* Steam Discount Badge over Image */}
        {hasDiscount && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-emerald-500 text-slate-950 font-black px-2.5 py-0.5 rounded-md text-xs shadow-lg shadow-emerald-500/40">
            <Tag className="w-3 h-3" />
            -{game.discountPercent}%
          </div>
        )}

        {/* Affinity Score (for recommendation tab) */}
        {showScore && game.affinityScore !== undefined && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-indigo-950/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-cyan-500/40 text-cyan-300 text-xs font-bold shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Score: {game.affinityScore}
          </div>
        )}

        {/* Top Right Action Buttons: Favorite (Heart) & Price Alert (Bell) */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          {/* 1-Click Favorite Button (Feeds Recommendations) */}
          <button
            onClick={() => onFavoriteClick && onFavoriteClick(game)}
            title={isFavorited ? "Remover dos Favoritos" : "Favoritar Jogo (Alimenta Recomendações)"}
            className={`p-2 rounded-xl backdrop-blur-md transition-all shadow-md ${
              isFavorited
                ? 'bg-rose-600 text-white shadow-rose-600/30 ring-2 ring-rose-400'
                : 'bg-slate-900/80 text-slate-400 hover:text-rose-400 hover:bg-slate-800'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-white' : ''}`} />
          </button>

          {/* Price Alert Button (Opens Modal) */}
          <button
            onClick={() => onOpenAlertModal && onOpenAlertModal(game, alert)}
            title={alert ? `Alerta ativo: R$ ${alert.targetPrice.toFixed(2)}` : "Criar Alerta de Preço por E-mail"}
            className={`p-2 rounded-xl backdrop-blur-md transition-all shadow-md ${
              alert
                ? 'bg-amber-500 text-slate-950 shadow-amber-500/30 ring-2 ring-amber-300 font-bold'
                : 'bg-slate-900/80 text-slate-400 hover:text-amber-400 hover:bg-slate-800'
            }`}
          >
            <Bell className={`w-4 h-4 ${alert ? 'fill-slate-950' : ''}`} />
          </button>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Genres Chips */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {genres.map((g) => (
              <span
                key={g.id || g.name}
                className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-indigo-950/60 text-indigo-300 border border-indigo-800/40"
              >
                {g.name}
              </span>
            ))}
          </div>

          {/* Title & Steam Link */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-base text-slate-100 group-hover:text-indigo-400 transition-colors line-clamp-1">
              {game.name}
            </h3>
            {game.steamUrl && (
              <a
                href={game.steamUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Abrir na loja da Steam"
                className="text-slate-500 hover:text-sky-400 transition-colors p-0.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mt-1.5">
            {tags.map((t) => (
              <span key={t.id || t.name} className="text-[10px] text-slate-400">
                #{t.name}
              </span>
            ))}
          </div>
        </div>

        {/* Price and Action Section */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 block">Preço Steam</span>
            <div className="flex items-baseline gap-1.5">
              {isFreeGame ? (
                <span className="text-base font-bold text-emerald-400">Grátis</span>
              ) : (
                <>
                  <span className="text-base font-bold text-emerald-400">
                    R$ {game.currentPrice ? game.currentPrice.toFixed(2) : '49.90'}
                  </span>
                  {hasDiscount && (
                    <span className="text-xs text-slate-500 line-through">
                      R$ {game.initialPrice.toFixed(2)}
                    </span>
                  )}
                </>
              )}
            </div>
          </div>

          {alert && (
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block flex items-center justify-end gap-1">
                <Bell className="w-3 h-3 text-amber-400" /> Alvo
              </span>
              <span className="text-xs font-semibold text-amber-300">
                R$ {alert.targetPrice.toFixed(2)}
              </span>
            </div>
          )}

          {showScore && (
            <button
              onClick={() => onOpenAlertModal(game)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow transition"
            >
              <Heart className="w-3.5 h-3.5" /> Favoritar
            </button>
          )}
        </div>

        {/* If match reasons exists */}
        {game.matchReasons?.genres?.length > 0 && (
          <div className="text-[11px] text-cyan-400/90 bg-cyan-950/40 px-2.5 py-1 rounded-md border border-cyan-900/40">
            🎯 Afinidade com seus gêneros: {game.matchReasons.genres.slice(0, 2).join(', ')}
          </div>
        )}
      </div>
    </div>
  );
}
