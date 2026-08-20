import React, { useState } from 'react';
import { Trash2, Bell, Heart, CheckCircle2, AlertTriangle, RefreshCw, ExternalLink, Sparkles, Filter } from 'lucide-react';

export function WishlistPage({
  alerts = [],
  favorites = [],
  loading,
  onRemoveAlert,
  onToggleFavorite,
  onOpenAlertModal,
  onTriggerCheck,
  actionLoading,
}) {
  const [filterType, setFilterType] = useState('all'); // 'all' | 'favorites' | 'alerts'

  // Combina jogos favoritos e jogos com alerta de preço sem duplicações
  const gamesMap = new Map();

  favorites.forEach((fav) => {
    if (fav.game?._id) {
      gamesMap.set(fav.game._id, {
        game: fav.game,
        favoriteId: fav._id,
        isFavorited: true,
        alert: null,
      });
    }
  });

  alerts.forEach((alt) => {
    if (alt.game?._id) {
      const existing = gamesMap.get(alt.game._id);
      if (existing) {
        existing.alert = alt;
      } else {
        gamesMap.set(alt.game._id, {
          game: alt.game,
          favoriteId: null,
          isFavorited: false,
          alert: alt,
        });
      }
    }
  });

  const allItems = Array.from(gamesMap.values());

  const filteredItems = allItems.filter((item) => {
    if (filterType === 'favorites') return item.isFavorited;
    if (filterType === 'alerts') return item.alert !== null;
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            Minha Coleção & Alertas
          </h2>
          <p className="text-sm text-slate-400">
            Gerencie seus jogos favoritos (para recomendações) e seus alertas de preço na Steam.
          </p>
        </div>

        <button
          onClick={onTriggerCheck}
          disabled={actionLoading}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold text-sm rounded-xl shadow-lg transition disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${actionLoading ? 'animate-spin' : ''}`} />
          {actionLoading ? 'Verificando...' : 'Verificar Preços Steam Agora'}
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800/80 pb-2 overflow-x-auto">
        <button
          onClick={() => setFilterType('all')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            filterType === 'all'
              ? 'bg-slate-800 text-white border border-slate-700 shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Filter className="w-3.5 h-3.5" />
          Todos ({allItems.length})
        </button>

        <button
          onClick={() => setFilterType('favorites')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            filterType === 'favorites'
              ? 'bg-rose-950 text-rose-300 border border-rose-800/60 shadow-md shadow-rose-950/50'
              : 'text-slate-400 hover:text-rose-400 hover:bg-slate-900'
          }`}
        >
          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
          Favoritos ({favorites.length})
        </button>

        <button
          onClick={() => setFilterType('alerts')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            filterType === 'alerts'
              ? 'bg-amber-950 text-amber-300 border border-amber-800/60 shadow-md shadow-amber-950/50'
              : 'text-slate-400 hover:text-amber-400 hover:bg-slate-900'
          }`}
        >
          <Bell className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          Alertas de Preço ({alerts.length})
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-400">Carregando sua coleção...</div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-20 glass-panel rounded-2xl space-y-3">
          <p className="text-slate-300 font-medium">Nenhum jogo encontrado nesta categoria.</p>
          <p className="text-xs text-slate-500">
            Vá até a aba "Explorar Jogos" e clique no ❤️ para favoritar ou no 🔔 para monitorar o preço!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(({ game, isFavorited, alert }) => {
            const hasDiscount = game.discountPercent > 0;
            const targetMet = alert ? (game.currentPrice || 0) <= alert.targetPrice : false;

            return (
              <div
                key={game._id}
                className="glass-card rounded-2xl overflow-hidden border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  {/* Game cover */}
                  <div className="relative h-40 w-full bg-slate-800">
                    {game.backgroundImage ? (
                      <img
                        src={game.backgroundImage}
                        alt={game.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-900 flex items-center justify-center text-xs text-slate-500">
                        Sem capa
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                    {/* Status Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {isFavorited && (
                        <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600/90 text-white text-[11px] font-bold shadow-lg">
                          <Heart className="w-3 h-3 fill-white" /> Favorito
                        </span>
                      )}

                      {alert && (
                        targetMet ? (
                          <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/90 text-white text-[11px] font-bold shadow-lg">
                            <CheckCircle2 className="w-3 h-3" /> Preço Atingido!
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/90 text-slate-950 text-[11px] font-black shadow-lg">
                            <Bell className="w-3 h-3 fill-slate-950" /> Alerta Ativo
                          </span>
                        )
                      )}
                    </div>

                    {/* Quick action buttons */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      {/* Heart Toggle */}
                      <button
                        onClick={() => onToggleFavorite(game)}
                        title={isFavorited ? "Remover dos Favoritos" : "Favoritar"}
                        className={`p-2 rounded-xl backdrop-blur-md transition ${
                          isFavorited
                            ? 'bg-rose-600 text-white shadow-md'
                            : 'bg-slate-900/80 text-slate-400 hover:text-rose-400'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isFavorited ? 'fill-white' : ''}`} />
                      </button>

                      {/* Remove Alert Button if exists */}
                      {alert && (
                        <button
                          onClick={() => onRemoveAlert(alert._id)}
                          title="Remover alerta de preço"
                          className="p-2 bg-slate-900/80 hover:bg-rose-600 text-slate-400 hover:text-white rounded-xl transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-lg text-white line-clamp-1">{game.name}</h3>
                      {game.steamUrl && (
                        <a
                          href={game.steamUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Abrir na Steam"
                          className="text-slate-500 hover:text-sky-400 p-0.5"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2 p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                          Preço Steam
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-base font-bold text-emerald-400">
                            {game.isFree ? 'Grátis' : `R$ ${game.currentPrice ? game.currentPrice.toFixed(2) : '0.00'}`}
                          </span>
                          {hasDiscount && (
                            <span className="text-[10px] text-emerald-300 font-bold bg-emerald-950 px-1 rounded">
                              -{game.discountPercent}%
                            </span>
                          )}
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                          Alerta de Preço
                        </span>
                        {alert ? (
                          <p className="text-base font-bold text-amber-400">
                            R$ {alert.targetPrice.toFixed(2)}
                          </p>
                        ) : (
                          <button
                            onClick={() => onOpenAlertModal(game)}
                            className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold mt-1 block"
                          >
                            + Criar Alerta
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer action */}
                <div className="p-4 border-t border-slate-800/80 bg-slate-900/40 flex items-center justify-between text-xs">
                  {alert ? (
                    <>
                      <span className="text-slate-400">
                        {alert.lastNotifiedAt
                          ? `Avisado: ${new Date(alert.lastNotifiedAt).toLocaleDateString()}`
                          : 'Monitorando queda'}
                      </span>
                      <button
                        onClick={() => onOpenAlertModal(game, alert)}
                        className="font-semibold text-indigo-400 hover:text-indigo-300"
                      >
                        Editar Alerta
                      </button>
                    </>
                  ) : (
                    <div className="w-full flex items-center justify-between">
                      <span className="text-slate-500">Apenas favoritado (Recomendações)</span>
                      <button
                        onClick={() => onOpenAlertModal(game)}
                        className="font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                      >
                        <Bell className="w-3.5 h-3.5" /> Monitorar Preço
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
