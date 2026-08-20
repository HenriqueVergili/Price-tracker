import React from 'react';
import { Gamepad2, Heart, Sparkles, RefreshCw, User, LogIn } from 'lucide-react';

export function Header({ activeTab, setActiveTab, user, onSimulateCheck, isChecking, onOpenLoginModal }) {
  return (
    <header className="sticky top-0 z-40 glass-panel border-b border-slate-800/80 mb-8 px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="Ink Ribbon Tracker" 
            className="w-10 h-10 rounded-full shadow-lg shadow-indigo-500/20 object-cover border border-slate-700/60"
          />
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Ink Ribbon Tracker
            </h1>
            <p className="text-xs text-slate-400">Steam Prices + RAWG.io + Smart Recommendations</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center p-1 bg-slate-900/90 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('explore')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'explore'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            Explorar Jogos
          </button>
          <button
            onClick={() => setActiveTab('wishlist')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'wishlist'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Heart className="w-4 h-4" />
            Favoritos & Alertas
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'recommendations'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Recomendações
          </button>
        </nav>

        {/* User Info & Quick Action */}
        <div className="flex items-center gap-3">
          <button
            onClick={onSimulateCheck}
            disabled={isChecking}
            title="Simular execução do Cron Job de checagem de preços"
            className="flex items-center gap-2 text-xs font-semibold px-3 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-cyan-500/20 rounded-lg transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
            {isChecking ? 'Checando...' : 'Disparar Cron Manual'}
          </button>

          {/* User Account / Login Button */}
          <button
            onClick={onOpenLoginModal}
            className="flex items-center gap-2.5 pl-3 pr-2 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition group text-left cursor-pointer"
            title="Gerenciar conta / Trocar de e-mail"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
              {user?.name?.[0]?.toUpperCase() || <User className="w-4 h-4" />}
            </div>
            <div className="leading-tight hidden sm:block">
              <span className="block font-semibold text-xs text-slate-200 group-hover:text-indigo-400 transition-colors">
                {user?.name || 'Entrar'}
              </span>
              <span className="text-slate-500 text-[10px] block truncate max-w-[120px]">
                {user?.email || 'Clique para login'}
              </span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
