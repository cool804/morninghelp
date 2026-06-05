/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ClothingStyle, ClothingCombo, OutfitItem } from '../types';
import { CLOTHING_ITEMS, STYLE_LITERALS, getRandomComboByStyle } from '../data/mockData';
import { RefreshCcw, Check, Sparkles, Heart } from 'lucide-react';

interface OutfitScreenProps {
  selectedStyle: ClothingStyle;
  selectedOutfit: ClothingCombo;
  onStyleChange: (style: ClothingStyle) => void;
  onOutfitChange: (combo: ClothingCombo) => void;
  onConfirm: () => void;
}

export const OutfitScreen: React.FC<OutfitScreenProps> = ({
  selectedStyle,
  selectedOutfit,
  onStyleChange,
  onOutfitChange,
  onConfirm
}) => {
  
  // Style config lists
  const styles: ClothingStyle[] = ['SIMPLE', 'VINTAGE', 'STREET', 'SPORTY'];

  // Handle random shuffle
  const handleShuffleSet = () => {
    const shuffle = getRandomComboByStyle(selectedStyle);
    onOutfitChange(shuffle);
  };

  // Cylcle helper for individual slot
  const handleSlotCycle = (category: 'top' | 'pants' | 'shoes' | 'accessory') => {
    const prefix = selectedStyle.toLowerCase();
    const items = CLOTHING_ITEMS.filter(i => i.category === category && i.id.includes(prefix));
    if (items.length === 0) return;

    const currentIndex = items.findIndex(i => i.id === selectedOutfit[category].id);
    const nextIndex = (currentIndex + 1) % items.length;
    
    onOutfitChange({
      ...selectedOutfit,
      [category]: items[nextIndex]
    });
  };

  const styleText = STYLE_LITERALS[selectedStyle];

  return (
    <div className="flex flex-col h-full bg-[#0F0F0F] text-[#F5F5F5] p-5 font-sans justify-between overflow-y-auto">
      
      {/* Top style toggles */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono tracking-widest text-[#3B82F6] bg-blue-500/10 border border-[#3B82F6]/35 px-2.5 py-0.5 uppercase">
            Phase 02 : Dress Maker
          </span>
          <button id="btn-like-outfit" className="p-1 px-2 border border-white/5 text-rose-500 hover:bg-[#222] transition-colors" type="button">
            <Heart size={13} fill="currentColor" />
          </button>
        </div>

        {/* Horizontal scroll of college aesthetic styles */}
        <div className="flex space-x-1.5 overflow-x-auto pb-1.5 scrollbar-none snap-x">
          {styles.map(st => (
            <button
              id={`btn-style-tab-${st}`}
              key={st}
              onClick={() => onStyleChange(st)}
              className={`px-3 py-1.5 text-[9px] font-mono tracking-wider uppercase whitespace-nowrap snap-center transition-all cursor-pointer ${
                selectedStyle === st
                  ? 'bg-white text-black font-bold'
                  : 'bg-[#151515] text-white/50 border border-white/5 hover:text-white hover:bg-[#222]'
              }`}
              type="button"
            >
              {st === 'SIMPLE' && '✨ '}
              {st === 'VINTAGE' && '🌲 '}
              {st === 'STREET' && '🛹 '}
              {st === 'SPORTY' && '⚡ '}
              {STYLE_LITERALS[st].title}
            </button>
          ))}
        </div>

        <div className="text-left bg-[#151515] border border-white/5 p-3">
          <div className="text-[9px] font-mono uppercase tracking-widest text-[#3B82F6] font-bold">Philosophy</div>
          <p className="text-xs text-white/80 font-bold mt-0.5">{styleText.title} · 潮流直覺推薦！</p>
        </div>

        {/* Dynamic Dresser Slots Panel */}
        <div className="grid grid-cols-2 gap-2.5">
          
          {/* Top (上衣) */}
          <div 
            id="slot-top"
            onClick={() => handleSlotCycle('top')}
            className="bg-[#151515] hover:bg-[#1E1E1E] p-3 border border-white/5 cursor-pointer transition-all text-left flex flex-col justify-between h-[105px] relative group"
            title="點擊更換上著衣物"
          >
            <span className="text-[8px] font-mono uppercase text-white/40 tracking-wider bg-white/5 border border-white/5 px-2 py-0.5 absolute top-2.5 left-2.5">
              Top
            </span>
            <span className="text-[8px] font-mono text-[#3B82F6] absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
              Cycle 🔄
            </span>
            <div className="text-3xl mt-4 text-center">{selectedOutfit.top.image}</div>
            <div className="text-[10px] font-bold text-white text-center truncate w-full font-mono mt-1">
              {selectedOutfit.top.name}
            </div>
          </div>

          {/* Pants (下著/裙裝) */}
          <div 
            id="slot-pants"
            onClick={() => handleSlotCycle('pants')}
            className="bg-[#151515] hover:bg-[#1E1E1E] p-3 border border-white/5 cursor-pointer transition-all text-left flex flex-col justify-between h-[105px] relative group"
            title="點擊更換下著裙裝"
          >
            <span className="text-[8px] font-mono uppercase text-white/40 tracking-wider bg-white/5 border border-white/5 px-2 py-0.5 absolute top-2.5 left-2.5">
              Bottom
            </span>
            <span className="text-[8px] font-mono text-[#3B82F6] absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
              Cycle 🔄
            </span>
            <div className="text-3xl mt-4 text-center">{selectedOutfit.pants.image}</div>
            <div className="text-[10px] font-bold text-white text-center truncate w-full font-mono mt-1">
              {selectedOutfit.pants.name}
            </div>
          </div>

          {/* Shoes (鞋子) */}
          <div 
            id="slot-shoes"
            onClick={() => handleSlotCycle('shoes')}
            className="bg-[#151515] hover:bg-[#1E1E1E] p-3 border border-white/5 cursor-pointer transition-all text-left flex flex-col justify-between h-[105px] relative group"
            title="點擊更換鞋款"
          >
            <span className="text-[8px] font-mono uppercase text-white/40 tracking-wider bg-white/5 border border-white/5 px-2 py-0.5 absolute top-2.5 left-2.5">
              Shoes
            </span>
            <span className="text-[8px] font-mono text-[#3B82F6] absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
              Cycle 🔄
            </span>
            <div className="text-3xl mt-4 text-center">{selectedOutfit.shoes.image}</div>
            <div className="text-[10px] font-bold text-white text-center truncate w-full font-mono mt-1">
              {selectedOutfit.shoes.name}
            </div>
          </div>

          {/* Accessory/Jacket (外套與配件) */}
          <div 
            id="slot-accessory"
            onClick={() => handleSlotCycle('accessory')}
            className="bg-[#151515] hover:bg-[#1E1E1E] p-3 border border-white/5 cursor-pointer transition-all text-left flex flex-col justify-between h-[105px] relative group"
            title="點擊更換精美配件"
          >
            <span className="text-[8px] font-mono uppercase text-white/40 tracking-wider bg-white/5 border border-white/5 px-2 py-0.5 absolute top-2.5 left-2.5">
              Accessory
            </span>
            <span className="text-[8px] font-mono text-[#3B82F6] absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
              Cycle 🔄
            </span>
            <div className="text-3xl mt-4 text-center">{selectedOutfit.accessory.image}</div>
            <div className="text-[10px] font-bold text-white text-center truncate w-full font-mono mt-1">
              {selectedOutfit.accessory.name}
            </div>
          </div>

        </div>

        <p className="text-[9px] text-white/40 text-center font-mono uppercase tracking-wide">💡 Tip: Tap single wardrobe core card to swap variant items</p>
      </div>

      {/* Confirms & Actions */}
      <div className="flex space-x-2 mt-4">
        <button
          id="btn-shuffle-outfit"
          onClick={handleShuffleSet}
          className="flex-1 bg-[#151515] hover:bg-[#222] active:bg-[#333] text-white font-mono font-bold py-3 px-3 border border-white/5 flex items-center justify-center space-x-2 cursor-pointer transition-all uppercase text-[10px] tracking-wider"
          type="button"
        >
          <RefreshCcw size={13} className="text-[#3B82F6]" />
          <span>換一套</span>
        </button>

        <button
          id="btn-confirm-outfit"
          onClick={onConfirm}
          className="flex-2 bg-[#3B82F6] hover:bg-blue-600 text-white font-mono font-bold py-3 px-4 shadow-md hover:shadow-lg flex items-center justify-center space-x-1.5 cursor-pointer transition-all uppercase text-[10px] tracking-widest"
          type="button"
        >
          <Check size={14} />
          <span>確任搭配</span>
        </button>
      </div>

    </div>
  );
};
