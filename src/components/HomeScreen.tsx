/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppScreen, ClothingStyle, BreakfastOption } from '../types';
import { CheckCircle2, Circle, Sun, CloudRain, Clock, ChevronRight, AlertCircle, Sparkles } from 'lucide-react';

interface HomeScreenProps {
  progress: {
    alarmCompleted: boolean;
    outfitCompleted: boolean;
    breakfastCompleted: boolean;
  };
  alarmTime: string;
  selectedStyle: ClothingStyle;
  selectedBreakfast: BreakfastOption | null;
  onNavigate: (screen: AppScreen) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  progress,
  alarmTime,
  selectedStyle,
  selectedBreakfast,
  onNavigate
}) => {
  return (
    <div className="flex flex-col h-full bg-[#0F0F0F] text-[#F5F5F5] p-5 font-sans justify-between overflow-y-auto">
      
      {/* Top Welcome Title */}
      <div className="space-y-3.5">
        <div className="bg-[#151515] border border-white/5 p-4 relative overflow-hidden">
          {/* Ambient wireframe details */}
          <div className="absolute top-0 right-0 w-12 h-12 border-b border-l border-white/10 pointer-events-none"></div>
          
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <div className="flex items-center space-x-1.5">
                <h2 className="text-lg font-bold text-white font-sans tracking-tight">晨安！😃</h2>
                <span className="text-base animate-pulse">☀️</span>
              </div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#3B82F6] font-bold">Prepare for Campus Chores</p>
            </div>
            
            {/* Cute Sun & Soft clouds layout */}
            <div className="relative">
              <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-full flex items-center justify-center animate-spin-slow">
                <Sun size={14} className="text-[#3B82F6]" />
              </div>
            </div>
          </div>
        </div>

        {/* Workflow Timeline Progress Map */}
        <div className="bg-[#151515] border border-white/5 p-4 space-y-3">
          <div className="text-[9px] font-mono uppercase tracking-widest text-white/30">Today's Progress</div>
          
          <div className="flex items-center justify-between relative px-2 py-1">
            {/* Horizontal Line underlay */}
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[1px] bg-white/5 z-0"></div>

            {/* Step 1: Wakeup Completion */}
            <div className="flex flex-col items-center z-10 space-y-1">
              <button
                id="btn-step-alarm"
                onClick={() => onNavigate(AppScreen.ALARM_SETUP)}
                className={`w-7 h-7 flex items-center justify-center font-mono font-bold text-xs border transition-all ${
                  progress.alarmCompleted
                    ? 'bg-[#3B82F6] border-[#3B82F6] text-white'
                    : 'bg-[#0F0F0F] border-white/10 text-white/40'
                }`}
                type="button"
              >
                1
              </button>
              <div className="text-[9px] font-bold text-white/70">起床狀態</div>
              {progress.alarmCompleted && <span className="text-[9px] text-[#3B82F6] font-mono">OK</span>}
            </div>

            {/* Step 2: Outfit selection */}
            <div className="flex flex-col items-center z-10 space-y-1">
              <button
                id="btn-step-outfit"
                onClick={() => onNavigate(AppScreen.OUTFIT_MATCH)}
                className={`w-7 h-7 flex items-center justify-center font-mono font-bold text-xs border transition-all ${
                  progress.outfitCompleted
                    ? 'bg-[#3B82F6] border-[#3B82F6] text-white'
                    : 'bg-[#151515] border-[#3B82F6]/60 text-[#3B82F6] animate-pulse'
                }`}
                type="button"
              >
                2
              </button>
              <div className="text-[9px] font-bold text-white/70">配穿搭</div>
              <span className="text-[8px] text-white/30 font-mono">
                {progress.outfitCompleted ? 'DONE' : 'RUN'}
              </span>
            </div>

            {/* Step 3: Breakfast Spin */}
            <div className="flex flex-col items-center z-10 space-y-1">
              <button
                id="btn-step-breakfast"
                onClick={() => onNavigate(AppScreen.BREAKFAST_ROULETTE)}
                className={`w-7 h-7 flex items-center justify-center font-mono font-bold text-xs border transition-all ${
                  progress.breakfastCompleted
                    ? 'bg-[#3B82F6] border-[#3B82F6] text-white'
                    : 'bg-[#0F0F0F] border-white/5 text-white/20'
                }`}
                type="button"
              >
                3
              </button>
              <div className="text-[9px] font-bold text-white/70">定早餐</div>
              <span className="text-[8px] text-white/30 font-mono">
                {progress.breakfastCompleted ? 'DONE' : 'PEND'}
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Info Cards Grid */}
        <div className="space-y-2">
          
          {/* Card 1: Alarm Clock Status */}
          <div className="flex items-center justify-between bg-[#151515] border border-white/5 p-3.5">
            <div className="flex items-center space-x-3">
              <div className="bg-[#3B82F6]/10 text-[#3B82F6] p-2">
                <CheckCircle2 size={15} />
              </div>
              <div className="text-left font-sans">
                <div className="text-[10px] font-mono uppercase tracking-wider text-white/30">Alarm Active</div>
                <div className="text-xs text-white font-bold">{alarmTime} <span className="text-[#3B82F6]">已挑戰解鎖</span></div>
                <div className="text-[9px] text-[#F5F5F5]/40">起床挑戰任務安全關閉</div>
              </div>
            </div>
            <div className="border border-emerald-500/25 text-emerald-400 text-[8px] font-mono uppercase tracking-wider px-2 py-0.5">
              PASSED ☀️
            </div>
          </div>

          {/* Card 2: Weather info matching requested image details */}
          <div className="flex items-center justify-between bg-[#151515] border border-white/5 p-3.5">
            <div className="flex items-center space-x-3">
              <div className="bg-[#3B82F6]/10 text-[#3B82F6] p-2">
                <CloudRain size={15} className="animate-bounce" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-mono uppercase tracking-wider text-white/30">Weather Forecast</div>
                <div className="text-xs text-white font-bold">23°C 晴時多雲</div>
                <div className="text-[9px] text-[#F5F5F5]/40">降雨機率 20% | 校園風力偏微涼</div>
              </div>
            </div>
            <div className="border border-white/10 text-white/60 text-[8px] font-mono uppercase tracking-wider px-2 py-0.5">
              CLOUDY
            </div>
          </div>

          {/* Card 3: Estimated Departure clock info */}
          <div className="flex items-center justify-between bg-[#151515] border border-white/5 p-3.5">
            <div className="flex items-center space-x-3">
              <div className="bg-slate-500/10 text-white/60 p-2">
                <Clock size={15} />
              </div>
              <div className="text-left font-sans">
                <div className="text-[10px] font-mono uppercase tracking-wider text-white/30">Estimated Departure</div>
                <div className="text-xs text-[#3B82F6] font-bold">07:45 <span className="text-white/40 font-normal">出門極限</span></div>
                <div className="text-[9px] text-[#F5F5F5]/40">建議保留 15 分鐘路程，從容前行</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Dynamic Navigation button at the bottom */}
      <div className="mt-4">
        {!progress.outfitCompleted ? (
          <button
            id="btn-nav-outfit"
            onClick={() => onNavigate(AppScreen.OUTFIT_MATCH)}
            className="w-full bg-[#3B82F6] hover:bg-blue-600 text-white font-mono uppercase tracking-widest text-xs py-3 px-4 flex items-center justify-center space-x-2 cursor-pointer transition-colors"
            type="button"
          >
            <span>🧩 挑選今日潮流穿搭</span>
            <ChevronRight size={14} />
          </button>
        ) : !progress.breakfastCompleted ? (
          <button
            id="btn-nav-breakfast"
            onClick={() => onNavigate(AppScreen.BREAKFAST_ROULETTE)}
            className="w-full bg-[#3B82F6] hover:bg-blue-600 text-white font-mono uppercase tracking-widest text-xs py-3 px-4 flex items-center justify-center space-x-2 cursor-pointer transition-colors"
            type="button"
          >
            <span>🍳 啟動幸運早餐輪盤</span>
            <ChevronRight size={14} />
          </button>
        ) : (
          <button
            id="btn-nav-result"
            onClick={() => onNavigate(AppScreen.RESULT)}
            className="w-full bg-white text-black hover:bg-slate-200 font-mono font-bold uppercase tracking-widest text-xs py-3 px-4 flex items-center justify-center space-x-2 cursor-pointer transition-colors animate-pulse"
            type="button"
          >
            <span>🚀 生成晨間行動總指南</span>
            <ChevronRight size={14} />
          </button>
        )}
      </div>

    </div>
  );
};
