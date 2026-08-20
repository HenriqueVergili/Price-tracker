import React, { useState } from 'react';
import { X, Bell, DollarSign, Check } from 'lucide-react';

export function PriceAlertModal({ game, currentAlert, isOpen, onClose, onSave, loading }) {
  const defaultTarget = currentAlert?.targetPrice || (game?.currentPrice ? Number((game.currentPrice * 0.8).toFixed(2)) : 29.99);
  const [targetPrice, setTargetPrice] = useState(defaultTarget);

  if (!isOpen || !game) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(game, Number(targetPrice));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="relative h-32 bg-slate-800">
          {game.backgroundImage ? (
            <img
              src={game.backgroundImage}
              alt={game.name}
              className="w-full h-full object-cover opacity-40"
            />
          ) : (
            <div className="w-full h-full bg-indigo-950/50" />
          )}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-900/80 text-slate-300 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-3 left-4 right-4">
            <h3 className="text-lg font-bold text-white truncate drop-shadow-md">{game.name}</h3>
            <p className="text-xs text-slate-300">
              Preço Atual: <strong className="text-emerald-400">R$ {game.currentPrice?.toFixed(2) || '49.90'}</strong>
            </p>
          </div>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Definir Preço Alvo (Target Price)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 font-semibold">
                R$
              </span>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                placeholder="Ex: 29.90"
              />
            </div>
            <p className="text-xs text-slate-400 mt-2">
              💡 Você receberá um e-mail com alerta quando o jogo atingir ou ficar abaixo deste valor.
            </p>
          </div>

          {/* Quick preset discounts */}
          <div className="flex gap-2">
            {[10, 20, 30, 50].map((discount) => {
              const discounted = (game.currentPrice || 50) * (1 - discount / 100);
              return (
                <button
                  type="button"
                  key={discount}
                  onClick={() => setTargetPrice(discounted.toFixed(2))}
                  className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg border border-slate-700 transition"
                >
                  -{discount}%
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-400 hover:text-slate-200"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition shadow-lg shadow-indigo-600/30 disabled:opacity-50"
            >
              <Bell className="w-4 h-4" />
              {loading ? 'Salvando...' : 'Salvar Alerta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
