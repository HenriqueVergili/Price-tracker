import React from 'react';
import { Crosshair, Map, Activity, ShieldAlert, Radio } from 'lucide-react';

export function ThemeBanner({ currentTheme }) {
  if (currentTheme === 'cs16') {
    return (
      <div className="mb-6 bg-[#4a5342] border-2 border-[#6a765f] border-b-[#232820] border-r-[#232820] p-3 shadow-md flex items-center justify-between text-xs text-[#d8decb] font-mono select-none">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#f5c22b] text-[#232820] font-black rounded-sm flex items-center justify-center text-[10px]">
            λ
          </div>
          <span className="font-bold text-[#f5c22b]">Counter-Strike 1.6 VGUI</span>
          <span className="text-[#9aa58c] hidden sm:inline">| Server: steam://connect/price-tracker-br:27015</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-[#262c21] px-2 py-0.5 border border-[#1a1e16] border-b-[#5b6552] border-r-[#5b6552] text-[#f5c22b]">
            PING: 15ms
          </span>
          <span className="bg-[#262c21] px-2 py-0.5 border border-[#1a1e16] border-b-[#5b6552] border-r-[#5b6552] text-[#38ef7d]">
            VAC SECURED
          </span>
        </div>
      </div>
    );
  }

  if (currentTheme === 'rdr2') {
    return (
      <div className="mb-6 bg-[#000000] border-3 border-[#e52421] p-3 shadow-[6px_6px_0px_#000000] flex items-center justify-between text-white select-none">
        <div className="flex items-center gap-3">
          <div className="px-2 py-0.5 bg-[#e52421] text-black font-black text-xs uppercase tracking-tighter" style={{ fontFamily: "'Alfa Slab One', sans-serif" }}>
            OUTLAW
          </div>
          <div>
            <span className="font-bold text-sm tracking-widest uppercase block text-white" style={{ fontFamily: "'Alfa Slab One', sans-serif" }}>
              RED DEAD II - PRICE LEDGER & BOUNTY HUNT
            </span>
            <span className="text-[11px] text-[#f7a4a7]">
              Van der Linde Gang ★ Frontier Economic Index
            </span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-[#ffd152]" style={{ fontFamily: "'Alfa Slab One', sans-serif" }}>
          <span>WANTED: DEAD OR ALIVE</span>
          <span>CAMP LEDGER: $1,899.00</span>
        </div>
      </div>
    );
  }

  if (currentTheme === 're1') {
    return (
      <div className="mb-6 bg-[#111317] border-2 border-[#5a6475] p-3 shadow-[0_0_15px_rgba(0,0,0,0.9)] flex items-center justify-between text-[#e6ebf2] select-none font-mono">
        <div className="flex items-center gap-3">
          {/* Animated ECG Pulse Monitor */}
          <div className="flex items-center gap-2 bg-[#05070a] px-3 py-1.5 border border-[#3c4350]">
            <Activity className="w-5 h-5 text-[#38ef7d] re1-ecg-pulse" />
            <div>
              <span className="text-[9px] text-[#718096] block uppercase leading-none">Condition</span>
              <span className="text-xs font-black text-[#38ef7d] tracking-widest leading-none">
                FINE [100%]
              </span>
            </div>
          </div>

          <div>
            <span className="font-bold text-xs tracking-widest text-[#c7a75c] uppercase block">
              SPENCER MANSION - ITEM MANAGEMENT
            </span>
            <span className="text-[10px] text-[#718096]">
              STARS Alpha Team | Storage Capacity: 8/8
            </span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-[#c7a75c]">
          <Radio className="w-4 h-4 text-[#38ef7d] animate-pulse" />
          <span>TRANSMISSION ACTIVE</span>
        </div>
      </div>
    );
  }

  return null;
}
