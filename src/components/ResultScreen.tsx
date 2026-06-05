/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BreakfastOption, ClothingCombo } from '../types';
import { MapPin, ArrowRight, ShieldCheck, Tag, Sparkles, Footprints, Heart, ThumbsUp, HelpCircle } from 'lucide-react';

interface ResultScreenProps {
  selectedBreakfast: BreakfastOption | null;
  selectedOutfit: ClothingCombo;
  onResetWorkflow: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  selectedBreakfast,
  selectedOutfit,
  onResetWorkflow
}) => {
  const [couponClaimed, setCouponClaimed] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const bf = selectedBreakfast || {
    food: '招牌豬排起司蛋餅',
    drink: '香醇鴛鴦奶茶',
    storeName: '中大宵夜街 晨間廚房',
    distance: '120m',
    walkTime: 4,
    coupon: '晨間廚房 滿 $60 折 $5'
  };

  const handleClaim = () => {
    setCouponClaimed(true);
  };

  const triggerDeparture = () => {
    setShowCelebration(true);
  };

  return (
    <div className="flex flex-col h-full bg-[#0F0F0F] text-[#F5F5F5] p-5 font-sans justify-between overflow-y-auto relative">
      
      {/* Confetti celebrate overlay */}
      {showCelebration && (
        <div className="absolute inset-0 bg-[#0F0F0F]/95 backdrop-blur-md z-30 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="w-14 h-14 bg-white/5 border border-[#3B82F6]/50 rounded-full flex items-center justify-center text-3xl animate-bounce mb-4">
            🚀
          </div>
          <h3 className="text-xl font-bold text-white font-sans tracking-tight">晨活大作戰！出發！</h3>
          <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mt-1 max-w-xs">
            Morning Energy Core Activated
          </p>
          <div className="bg-[#151515] border border-white/5 p-3.5 w-full mt-4 text-left space-y-1.5 font-mono">
            <div className="text-[10px] text-[#3B82F6] font-bold uppercase tracking-wider">📢 Morning Memo</div>
            <div className="text-xs text-white">早餐：{bf.food} + {bf.drink} ({bf.storeName})</div>
            <div className="text-xs text-white/50">穿搭風格：{selectedOutfit.top.name} + {selectedOutfit.pants.name}</div>
          </div>
          <div className="mt-6 flex flex-col space-y-2 w-full">
            <button
              id="btn-celebrate-close"
              onClick={() => {
                setShowCelebration(false);
                onResetWorkflow();
              }}
              className="w-full bg-[#3B82F6] hover:bg-blue-600 text-white font-mono font-bold py-2.5 text-xs uppercase tracking-widest cursor-pointer"
              type="button"
            >
              開啟明早救星計畫 ⏰
            </button>
            <button
              id="btn-celebrate-dismiss"
              onClick={() => setShowCelebration(false)}
              className="w-full bg-[#151515] text-[#3B82F6] border border-white/5 hover:bg-black font-semibold font-mono py-2 text-xs"
              type="button"
            >
              返回調整
            </button>
          </div>
        </div>
      )}

      {/* Top Title Bar */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between pb-1">
          <span className="text-[10px] font-mono tracking-widest text-[#3B82F6] bg-blue-500/10 border border-[#3B82F6]/35 px-2.5 py-0.5 uppercase">
            Phase 04 : Departure Gate
          </span>
          <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Done</span>
        </div>

        {/* Dynamic Breakfast detail block */}
        <div className="bg-[#151515] border border-white/5 p-4 flex items-center space-x-3.5 relative overflow-hidden">
          <div className="absolute top-[-15px] right-[-15px] text-3xl text-white/5 select-none font-sans font-black pointer-events-none">
            YUMMY
          </div>
          
          <div className="w-11 h-11 bg-white/5 border border-white/5 flex items-center justify-center text-2xl">
            {bf.food.includes('餅') ? '🍳' : '🥪'}
          </div>

          <div className="text-left flex-1 font-sans">
            <div className="text-[10px] font-mono tracking-widest text-[#3B82F6] font-bold uppercase">今日早餐首選</div>
            <h4 className="text-sm font-bold text-white">{bf.food} ＋ {bf.drink}</h4>
            <div className="text-[9px] font-mono text-white/40 mt-0.5 uppercase tracking-wide">
              Store: {bf.storeName}
            </div>
          </div>
        </div>

        {/* Navigation Map Walk Summary */}
        <div className="bg-[#151515] border border-white/5 p-3.5 text-left space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">Optimal Path</span>
            <span className="text-[10px] text-[#3B82F6] font-mono flex items-center space-x-1 uppercase">
              <Footprints size={12} className="animate-pulse" />
              <span>Walk time {bf.walkTime} min</span>
            </span>
          </div>

          <div className="bg-[#1A1A1A] border border-white/5 p-2 px-3 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center space-x-1.5 text-white/50">
              <MapPin size={13} className="text-[#3B82F6]" />
              <span className="font-bold text-white">Target:</span>
              <span className="truncate max-w-[120px] text-white/80">{bf.storeName}</span>
            </div>
            <div className="text-[9px] text-[#3B82F6] bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5">
              Distance: {bf.distance}
            </div>
          </div>
          
          {/* Walking Route mockup icon progress */}
          <div className="flex items-center justify-center space-x-2 py-1.5 px-3 bg-white/5 border border-white/5 text-[9px] text-[#3B82F6] font-mono uppercase tracking-wider">
            <span>Dorm 🚪</span>
            <ArrowRight size={11} className="text-white/20 animate-pulse" />
            <span>Boulevard 🌳</span>
            <ArrowRight size={11} className="text-white/20" />
            <span>Gate 🏛️</span>
            <ArrowRight size={11} className="text-white/20 animate-pulse" />
            <span>Eat 🍳</span>
          </div>
        </div>

        {/* Selected Dresser Outfit summary matching user dress up */}
        <div className="bg-[#151515] border border-white/5 p-3.5 text-left space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">Equipped Gear Outfit</span>
            <ThumbsUp size={12} className="text-[#3B82F6]" />
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            <div className="bg-[#1C1C1C] hover:bg-[#252525] p-2 text-center border border-white/5 transition-colors">
              <div className="text-lg">{selectedOutfit.top.image}</div>
              <div className="text-[8px] font-mono text-white/40 truncate mt-0.5">{selectedOutfit.top.name}</div>
            </div>
            <div className="bg-[#1C1C1C] hover:bg-[#252525] p-2 text-center border border-white/5 transition-colors">
              <div className="text-lg">{selectedOutfit.pants.image}</div>
              <div className="text-[8px] font-mono text-white/40 truncate mt-0.5">{selectedOutfit.pants.name}</div>
            </div>
            <div className="bg-[#1C1C1C] hover:bg-[#252525] p-2 text-center border border-white/5 transition-colors">
              <div className="text-lg">{selectedOutfit.shoes.image}</div>
              <div className="text-[8px] font-mono text-white/40 truncate mt-0.5">{selectedOutfit.shoes.name}</div>
            </div>
            <div className="bg-[#1C1C1C] hover:bg-[#252525] p-2 text-center border border-white/5 transition-colors">
              <div className="text-lg">{selectedOutfit.accessory.image}</div>
              <div className="text-[8px] font-mono text-white/40 truncate mt-0.5">{selectedOutfit.accessory.name}</div>
            </div>
          </div>
        </div>

        {/* Coupons claiming element */}
        <div className="bg-[#151515] border border-white/5 p-3.5 text-left space-y-2">
          <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/50 flex items-center space-x-1">
            <Tag size={13} className="text-[#3B82F6]" />
            <span>Exclusive Campus Voucher</span>
          </h4>

          <div className="flex items-center justify-between p-2.5 bg-emerald-500/5 border border-emerald-500/20">
            <div>
              <div className="text-xs font-bold text-emerald-400 font-mono uppercase tracking-[0.05em]">{bf.coupon || '消費滿 $60 折 $5'}</div>
              <div className="text-[9px] text-white/40 mt-1">配合店家：{bf.storeName} (有效：2026/05/31)</div>
            </div>
            <button
              id="btn-claim-coupon"
              onClick={handleClaim}
              disabled={couponClaimed}
              className={`text-[9px] font-mono uppercase tracking-widest font-bold px-3 py-1.5 transition-all text-center focus:outline-none cursor-pointer ${
                couponClaimed
                  ? 'bg-white/5 text-white/20 border border-white/5 shadow-none cursor-not-allowed'
                  : 'bg-white text-black hover:bg-slate-200'
              }`}
              type="button"
            >
              {couponClaimed ? 'Claimed ✔' : 'Claim'}
            </button>
          </div>
        </div>
      </div>

      {/* Celebrating exit button */}
      <div className="mt-4">
        <button
          id="btn-ready-to-depart"
          onClick={triggerDeparture}
          className="w-full bg-[#3B82F6] hover:bg-blue-600 active:bg-blue-700 text-white font-mono font-bold uppercase tracking-[0.2em] py-3.5 px-4 shadow-lg hover:shadow-xl transition-all text-center flex items-center justify-center space-x-2 text-xs cursor-pointer animate-pulse"
          type="button"
        >
          <span>準備出門 DEPART 🚀</span>
        </button>
      </div>

    </div>
  );
};
