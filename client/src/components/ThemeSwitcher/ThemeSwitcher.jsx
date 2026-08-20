import React, { useState } from 'react';
import { Palette, Sparkles, Crosshair, Map, ShieldAlert, Check } from 'lucide-react';

export const THEMES = [
  {
    id: 'default',
    name: 'Cyberpunk Modern',
    game: 'Padrão',
    icon: Sparkles,
    badgeColor: 'bg-indigo-600',
    borderColor: 'border-indigo-500',
    description: 'Interface escura moderna com glassmorphism e neon.',
  },
  {
    id: 'cs16',
    name: 'CS 1.6 VGUI',
    game: 'Counter-Strike 1.6',
    icon: Crosshair,
    badgeColor: 'bg-[#4a5342] text-[#f5c22b] border-[#6a765f]',
    borderColor: 'border-[#f5c22b]',
    description: 'Menu clássico militar VGUI de 2003 com bordas 3D chanfradas.',
  },
  {
    id: 'rdr2',
    name: 'RDR2 Outlaw Blood Red',
    game: 'Red Dead Redemption 2',
    icon: Map,
    badgeColor: 'bg-[#ba1c24] text-white border-[#000000]',
    borderColor: 'border-[#ba1c24]',
    description: 'Fundo vermelho carmim icônico, tipografia de carimbo e molduras do Velho Oeste.',
  },
  {
    id: 're1',
    name: 'RE1 Inventory',
    game: 'Resident Evil 1',
    icon: ShieldAlert,
    badgeColor: 'bg-[#15181f] text-[#38ef7d] border-[#c7a75c]',
    borderColor: 'border-[#38ef7d]',
    description: 'Molduras industriais de sobrevivência e monitor ECG cardíaco.',
  },
];

export function ThemeSwitcher({ currentTheme, onSelectTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed right-3 top-1/2 -translate-y-1/2 z-50 flex items-center">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        title="Alternar Estilo Visual do Site"
        className={`p-3 rounded-l-2xl shadow-2xl backdrop-blur-md transition-all flex flex-col items-center gap-1 border-y border-l ${
          isOpen
            ? 'bg-indigo-600 text-white border-indigo-400 translate-x-0'
            : 'bg-slate-900/90 text-indigo-400 hover:text-white border-slate-700 hover:bg-slate-800'
        }`}
      >
        <Palette className="w-5 h-5 animate-pulse" />
        <span className="text-[9px] font-black uppercase tracking-wider flex flex-col items-center leading-none gap-0.5 hidden sm:flex">
          <span>T</span>
          <span>E</span>
          <span>M</span>
          <span>A</span>
          <span>S</span>
        </span>
      </button>

      {/* Floating Flyout Menu */}
      {isOpen && (
        <div className="w-72 bg-slate-900/95 border border-slate-700 rounded-2xl shadow-2xl p-4 backdrop-blur-xl animate-fadeIn space-y-3 mr-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-indigo-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Personalidade Visual
              </h4>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white text-xs font-bold px-1.5 py-0.5 rounded hover:bg-slate-800"
            >
              ✕
            </button>
          </div>

          <p className="text-[11px] text-slate-400">
            Escolha uma HUD temática inspirada nos maiores clássicos dos games:
          </p>

          <div className="space-y-2">
            {THEMES.map((theme) => {
              const Icon = theme.icon;
              const isSelected = currentTheme === theme.id;

              return (
                <button
                  key={theme.id}
                  onClick={() => {
                    onSelectTheme(theme.id);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between group ${
                    isSelected
                      ? `bg-slate-800 ${theme.borderColor} ring-1 ring-white/20 shadow-lg`
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg border shadow-sm ${theme.badgeColor} flex items-center justify-center`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-slate-100 group-hover:text-white">
                        {theme.game}
                      </span>
                      <span className="block text-[10px] text-slate-400 leading-tight">
                        {theme.name}
                      </span>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
