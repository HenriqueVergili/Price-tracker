import React from 'react';
import { Trash2, Bell, CheckCircle2, AlertTriangle, RefreshCw, ExternalLink, Tag } from 'lucide-react';

export function WishlistPage({
  alerts,
  loading,
  onRemove,
  onOpenAlertModal,
  onTriggerCheck,
  actionLoading,
}) {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Bell className="w-6 h-6 text-indigo-400" />
            Meus Jogos Favoritados & Alertas
          </h2>
          <p className="text-sm text-slate-400">
            Acompanhe o status do preço alvo e receba avisos por e-mail quando o preço baixar.
          </p>
        </div>

        <button
          onClick={onTriggerCheck}
          disabled={actionLoading}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold text-sm rounded-xl shadow-lg transition"
        >
          <RefreshCw className={`w-4 h-4 ${actionLoading ? 'animate-spin' : ''}`} />
          Verificar Preços Agora (Steam Sync)
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-400">Carregando seus alertas...</div>
      ) : alerts.length === 0 ? (
        <div className="text-center py-20 glass-panel rounded-2xl space-y-3">
          <p className="text-slate-300 font-medium">Sua Wishlist está vazia!</p>
          <p className="text-xs text-slate-500">
            Vá até a aba "Explorar Jogos", busque seus títulos favoritos e clique no coração para configurar seu preço alvo.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alerts.map((alert) => {
            const game = alert.game;
            if (!game) return null;
            const targetMet = (game.currentPrice || 0) <= alert.targetPrice;
            const hasDiscount = game.discountPercent > 0;

            return (
              <div
                key={alert._id}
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

                    {/* Status badge */}
                    <div className="absolute top-3 left-3">
                      {targetMet ? (
                        <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/90 text-white text-xs font-bold shadow-lg">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Preço Atingido!
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/80 text-white text-xs font-bold shadow-lg">
                          <AlertTriangle className="w-3.5 h-3.5" /> Monitorando
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => onRemove(alert._id)}
                      title="Remover alerta"
                      className="absolute top-3 right-3 p-2 bg-slate-900/80 hover:bg-rose-600 text-slate-400 hover:text-white rounded-xl transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
                            {game.isFree ? 'Grátis' : `R$ ${game.currentPrice?.toFixed(2) || '0.00'}`}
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
                          Preço Alvo
                        </span>
                        <p className="text-base font-bold text-amber-400">
                          R$ {alert.targetPrice?.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer action */}
                <div className="p-4 border-t border-slate-800/80 bg-slate-900/40 flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    {alert.lastNotifiedAt
                      ? `Notificado em: ${new Date(alert.lastNotifiedAt).toLocaleDateString()}`
                      : 'Aguardando atingir o alvo'}
                  </span>
                  <button
                    onClick={() => onOpenAlertModal(game, alert)}
                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                  >
                    Editar Alvo
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
