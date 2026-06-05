/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { BreakfastOption } from '../types';
import { BREAKFAST_DEFAULTS, STORE_LOCATIONS } from '../data/mockData';
import { Compass, Sparkles, MapPin, Navigation, Map } from 'lucide-react';

interface BreakfastScreenProps {
  selectedBreakfast: BreakfastOption | null;
  onSelect: (option: BreakfastOption) => void;
  onConfirm: () => void;
}

export const BreakfastScreen: React.FC<BreakfastScreenProps> = ({
  selectedBreakfast,
  onSelect,
  onConfirm
}) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinDegree, setSpinDegree] = useState(0);
  const [activeShopIndex, setActiveShopIndex] = useState<number | null>(null);
  
  // Audio beep reference for spin clicks
  const playTickSound = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        const ctx = new AudioContextClass();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      }
    } catch (_) {}
  };

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    
    // Select the winner choice FIRST to compute the precise physical landing angle
    const randomIndex = Math.floor(Math.random() * BREAKFAST_DEFAULTS.length);
    const randomOption = BREAKFAST_DEFAULTS[randomIndex];

    // Match the store index corresponding to the food selection
    const coreKeywords = ['萊姆斯', '惟客', '全家', '7-11', '喜樂', '吃找餐', '麥味登', '哈堡堡'];
    const shopIndex = STORE_LOCATIONS.findIndex(s => {
      const matchedKw = coreKeywords.find(kw => randomOption.storeName.includes(kw));
      return matchedKw ? s.name.includes(matchedKw) : s.name === randomOption.storeName;
    });
    const finalShopIndex = shopIndex !== -1 ? shopIndex : 0;

    // landing degrees: pointer is at the very top (270 degrees in SVG circle standard)
    const totalSectors = STORE_LOCATIONS.length;
    const sectorAngle = 360 / totalSectors;
    const targetSliceMiddle = (finalShopIndex + 0.5) * sectorAngle;
    const landingDegrees = 270 - targetSliceMiddle;
    
    // Smooth timing and rotation degree
    const extraSpins = 5 + Math.floor(Math.random() * 3); // 5 to 7 spins
    const targetDeg = (spinDegree - (spinDegree % 360)) + extraSpins * 360 + landingDegrees;
    setSpinDegree(targetDeg);

    // Play virtual tick sounds at intervals
    let count = 0;
    const interval = setInterval(() => {
      if (count < 18) {
        playTickSound();
        count++;
      } else {
        clearInterval(interval);
      }
    }, 100);

    setTimeout(() => {
      setIsSpinning(false);
      clearInterval(interval);

      onSelect(randomOption);
      setActiveShopIndex(finalShopIndex);
    }, 2200);
  };

  // Generate sectors Dynamically from STORE_LOCATIONS with rich neon colors
  const colors = [
    '#f87171', '#facc15', '#60a5fa', '#fb923c', '#4ade80', '#c084fc',
    '#38bdf8', '#f472b6', '#34d399', '#fb7185', '#a78bfa', '#fbbf24',
    '#2dd4bf', '#a3e635'
  ];

  const sectors = STORE_LOCATIONS.map((loc, idx) => ({
    text: loc.shortName || loc.name,
    color: colors[idx % colors.length]
  }));

  return (
    <div className="flex flex-col h-full bg-[#0F0F0F] text-[#F5F5F5] p-5 font-sans justify-between overflow-y-auto">
      
      <div className="space-y-4">
        {/* Step Banner */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono tracking-widest text-[#3B82F6] bg-blue-500/10 border border-[#3B82F6]/35 px-2.5 py-0.5 uppercase">
            Phase 03 : Food Roulette
          </span>
          <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider">Campus Store Finder</span>
        </div>

        {/* Dynamic Spinning Wheel Canvas layout */}
        <div className="flex flex-col items-center justify-center bg-[#151515] border border-white/5 p-4">
          <div className="text-center font-mono text-[9px] uppercase tracking-widest text-white/30 mb-2">Lucky Breakfast Wheel 🎡</div>
          
          <div className="relative w-44 h-44 mb-3 flex items-center justify-center">
            {/* Pointer peg */}
            <div className="absolute top-0 z-20 -translate-y-1">
              <div className="w-5 h-6 bg-[#3B82F6] rounded-b-full shadow-md relative flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
              </div>
            </div>

            {/* Spinner Wheel SVG */}
            <div 
              style={{ 
                transform: `rotate(${spinDegree}deg)`,
                transition: isSpinning ? 'transform 2.2s cubic-bezier(0.15, 0.85, 0.2, 1)' : 'none'
              }}
              className="w-full h-full rounded-full border-4 border-white/5 shadow-md relative overflow-hidden"
            >
              {/* Outer wheel graphics using SVG sectors */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {sectors.map((sec, idx) => {
                  const angle = 360 / sectors.length;
                  const startAngle = idx * angle;
                  // SVG sectors paths
                  const r = 50;
                  const x1 = r + r * Math.cos((startAngle * Math.PI) / 180);
                  const y1 = r + r * Math.sin((startAngle * Math.PI) / 180);
                  const x2 = r + r * Math.cos(((startAngle + angle) * Math.PI) / 180);
                  const y2 = r + r * Math.sin(((startAngle + angle) * Math.PI) / 180);
                  const pathData = `M50,50 L${x1},${y1} A${r},${r} 0 0,1 ${x2},${y2} Z`;

                  // text positioning
                  const midAngle = startAngle + parseFloat((angle / 2).toString());
                  const tx = r + (r * 0.68) * Math.cos((midAngle * Math.PI) / 180);
                  const ty = r + (r * 0.68) * Math.sin((midAngle * Math.PI) / 180);

                  return (
                    <g key={idx}>
                      <path d={pathData} fill={sec.color + '10'} stroke={sec.color + '30'} strokeWidth="0.5" />
                      <text 
                        x={tx} 
                        y={ty} 
                        fill="#F5F5F5" 
                        fontSize={sectors.length > 8 ? "3.2" : "5.5"} 
                        fontWeight="bold" 
                        textAnchor="middle" 
                        transform={`rotate(${midAngle + 90}, ${tx}, ${ty})`}
                      >
                        {sec.text}
                      </text>
                    </g>
                  );
                })}
                {/* Center peg */}
                <circle cx="50" cy="50" r="10" fill="#3B82F6" />
                <circle cx="50" cy="50" r="4" fill="#ffffff" />
              </svg>
            </div>

            {/* Spinner Button center */}
            <button
              id="btn-spin-wheel"
              onClick={handleSpin}
              disabled={isSpinning}
              className="absolute z-10 w-11 h-11 bg-white hover:bg-slate-200 active:bg-slate-300 rounded-full text-black font-mono font-bold text-[10px] shadow-md flex flex-col items-center justify-center border-2 border-black cursor-pointer select-none"
              type="button"
            >
              <span>{isSpinning ? '轉動中' : 'SPIN'}</span>
            </button>
          </div>

          {/* Spin Result Display */}
          <div className="w-full bg-[#1A1A1A] border border-dashed border-white/10 p-2.5 text-center min-h-[50px] flex items-center justify-center">
            {selectedBreakfast ? (
              <div className="animate-fade-in text-left">
                <div className="text-[9px] font-mono tracking-widest text-[#3B82F6] uppercase font-bold text-center mb-0.5">🎰 Winner Choice</div>
                <div className="text-xs font-bold text-white text-center">
                  {selectedBreakfast.storeName} - {selectedBreakfast.food} + {selectedBreakfast.drink}
                </div>
                <div className="text-[9px] text-white/40 text-center mt-0.5 font-sans">
                  距離約 {selectedBreakfast.distance} · 步行僅需 {selectedBreakfast.walkTime} 分鐘
                </div>
              </div>
            ) : (
              <div className="text-white/40 text-[9px] font-mono uppercase tracking-wide flex items-center space-x-1 justify-center py-2">
                <span>🎯 SPIN TO RANDOM GENERATE BREKKY</span>
              </div>
            )}
          </div>
        </div>

        {/* Live SVG Map Navigation simulator */}
        <div className="bg-[#151515] border border-white/5 p-3">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">Campus Outlet Map</span>
            <span className="text-[8px] text-emerald-400 font-mono uppercase tracking-wide">● LIVE ACTIVE</span>
          </div>

          {/* Map canvas SVG mockup */}
          <div className="bg-[#0E0E0E] h-24 border border-white/5 relative overflow-hidden mb-2">
            {/* Simple roads rendering inside SVG */}
            <svg className="absolute inset-0 w-full h-full z-0 opacity-20">
              <line x1="0" y1="50" x2="300" y2="50" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="180" y1="0" x2="180" y2="100" stroke="#FFFFFF" strokeWidth="2" />
              {/* Greenery */}
              <rect x="10" y="10" width="30" height="30" fill="#222" />
              <rect x="200" y="55" width="80" height="35" fill="#222" />
            </svg>

            {/* University Tag */}
            <span className="absolute top-1 left-2 text-[8px] bg-white/5 border border-white/10 text-white/65 font-mono uppercase tracking-wider px-1.5 py-0.5">
              Campus Peripheral
            </span>

            {/* Shop Markers */}
            {STORE_LOCATIONS.map((loc, idx) => {
              const isActive = idx === activeShopIndex;
              return (
                <div 
                  key={idx}
                  style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                  onClick={() => setActiveShopIndex(idx)}
                >
                  <MapPin 
                    size={isActive ? 22 : 16} 
                    className={`transition-all ${isActive ? 'text-[#3B82F6] animate-bounce' : 'text-white/40 hover:text-[#3B82F6]'}`} 
                  />
                  <div className={`absolute left-1/2 -translate-x-1/2 -top-6 whitespace-nowrap bg-black/95 text-white font-mono text-[8px] border border-white/10 px-1 py-0.5 shadow-sm transition-opacity pointer-events-none ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}>
                    {loc.name} ({loc.dist})
                  </div>
                </div>
              );
            })}
          </div>

          {/* List of Shops with explicit styling matching screenshot */}
          <div className="space-y-1.5 max-h-[140px] overflow-y-auto">
            {STORE_LOCATIONS.map((loc, idx) => {
              const isActive = idx === activeShopIndex;
              return (
                <div
                  id={`shop-item-${idx}`}
                  key={idx}
                  onClick={() => {
                    setActiveShopIndex(idx);
                    // Dynamically map selected item if clicked precisely
                    const coreKeywords = ['萊姆斯', '惟客', '全家', '7-11', '喜樂', '吃找餐', '麥味登', '哈堡堡'];
                    const matchedKw = coreKeywords.find(kw => loc.name.includes(kw));
                    const matchingB = BREAKFAST_DEFAULTS.find(b => 
                      matchedKw ? b.storeName.includes(matchedKw) : b.storeName === loc.name
                    );
                    if (matchingB) onSelect(matchingB);
                  }}
                  className={`flex justify-between items-center p-2 border transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-blue-500/10 border-[#3B82F6]/30' 
                      : 'bg-[#1A1A1A]/40 hover:bg-[#1A1A1A] border-white/5'
                  }`}
                >
                  <div className="flex items-center space-x-2 text-left">
                    <div className={`w-1.5 h-1.5 ${isActive ? 'bg-[#3B82F6] animate-ping' : 'bg-white/10'}`}></div>
                    <div>
                      <div className="text-[11px] font-bold text-white font-mono">{loc.name}</div>
                      <div className="text-[9px] text-white/40">距離約 {loc.dist}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[8px] font-mono border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 font-bold px-1.5 py-0.5 uppercase tracking-wide">
                      {loc.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Confirmation Actions */}
      <div className="mt-4">
        <button
          id="btn-confirm-breakfast"
          onClick={onConfirm}
          disabled={!selectedBreakfast}
          className={`w-full font-mono font-bold uppercase tracking-widest text-xs py-3 px-4 shadow-md transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
            selectedBreakfast
              ? 'bg-white text-black hover:bg-slate-200'
              : 'bg-[#151515] text-white/20 border border-white/5 cursor-not-allowed'
          }`}
          type="button"
        >
          <span>確認今日美味早餐</span>
          <Sparkles size={13} className="animate-spin-slow text-[#3B82F6]" />
        </button>
      </div>

    </div>
  );
};
