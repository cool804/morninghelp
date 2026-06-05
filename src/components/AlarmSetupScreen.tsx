/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AlarmConfig, RepeatType, AppScreen } from '../types';
import { Volume2, VolumeX, Bell, Radio, Sparkles, Shirt, Compass, Smile } from 'lucide-react';

interface AlarmSetupScreenProps {
  alarmConfig: AlarmConfig;
  onUpdateConfig: (config: Partial<AlarmConfig>) => void;
  onSave: () => void;
}

export const AlarmSetupScreen: React.FC<AlarmSetupScreenProps> = ({
  alarmConfig,
  onUpdateConfig,
  onSave
}) => {
  const [hours, setHours] = useState(alarmConfig.hours);
  const [minutes, setMinutes] = useState(alarmConfig.minutes);

  const incrementHour = () => setHours(h => (h + 1) % 24);
  const decrementHour = () => setHours(h => (h - 1 + 24) % 24);
  const incrementMinute = () => setMinutes(m => (m + 5) % 60);
  const decrementMinute = () => setMinutes(m => (m - 5 + 60) % 60);

  const formatNum = (num: number) => String(num).padStart(2, '0');

  const handleSave = () => {
    onUpdateConfig({ hours, minutes });
    onSave();
  };

  return (
    <div className="flex flex-col h-full bg-[#0F0F0F] text-[#F5F5F5] p-5 font-sans justify-between overflow-y-auto">
      {/* Top Bar Navigation Preview */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] font-mono tracking-widest text-[#3B82F6] bg-blue-500/10 border border-[#3B82F6]/35 px-2.5 py-0.5 uppercase">
          Phase 01 : Config Alarm
        </span>
        <div className="flex space-x-1.5">
          <span className="w-1.5 h-1.5 bg-[#3B82F6]"></span>
          <span className="w-1.5 h-1.5 bg-white/10"></span>
          <span className="w-1.5 h-1.5 bg-white/10"></span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Title */}
        <div className="text-center font-sans">
          <h2 className="text-2xl font-bold tracking-tighter text-white">早晨救星鬧鐘</h2>
          <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mt-1">Setup Morning Energy Core</p>
        </div>

        {/* Custom Hour/Minute Selector Wheel representation */}
        <div className="bg-[#151515] border border-white/5 p-4 relative overflow-hidden">
          <div className="text-center font-mono text-[9px] uppercase tracking-widest text-white/30 mb-2">Configure Alarm Time</div>
          
          <div className="flex justify-center items-center space-x-6 py-2">
            {/* Hour Wheel */}
            <div className="flex flex-col items-center">
              <button 
                id="btn-incr-hour"
                onClick={incrementHour} 
                className="p-1 px-2 text-white/40 hover:text-[#3B82F6] hover:bg-[#222] transition-colors font-mono"
                type="button"
              >
                ▲
              </button>
              <div className="text-4xl font-extrabold font-mono tracking-wider text-white py-1">
                {formatNum(hours)}
              </div>
              <button 
                id="btn-decr-hour"
                onClick={decrementHour} 
                className="p-1 px-2 text-white/40 hover:text-[#3B82F6] hover:bg-[#222] transition-colors font-mono"
                type="button"
              >
                ▼
              </button>
            </div>

            {/* Separator */}
            <div className="text-3xl font-bold text-[#3B82F6] animate-pulse">:</div>

            {/* Minute Wheel */}
            <div className="flex flex-col items-center">
              <button 
                id="btn-incr-min"
                onClick={incrementMinute} 
                className="p-1 px-2 text-white/40 hover:text-[#3B82F6] hover:bg-[#222] transition-colors font-mono"
                type="button"
              >
                ▲
              </button>
              <div className="text-4xl font-extrabold font-mono tracking-wider text-white py-1">
                {formatNum(minutes)}
              </div>
              <button 
                id="btn-decr-min"
                onClick={decrementMinute} 
                className="p-1 px-2 text-white/40 hover:text-[#3B82F6] hover:bg-[#222] transition-colors font-mono"
                type="button"
              >
                ▼
              </button>
            </div>
          </div>

          <div className="border-t border-dashed border-white/10 mt-3 pt-3 flex justify-between items-center text-[10px]">
            <span className="text-white/40 font-mono uppercase tracking-widest">Repeat</span>
            <div className="flex space-x-1.5">
              <button
                id="btn-repeat-weekdays"
                onClick={() => onUpdateConfig({ repeat: 'WEEKDAYS' })}
                className={`px-3 py-1.5 text-[9px] font-mono tracking-wider uppercase transition-all ${
                  alarmConfig.repeat === 'WEEKDAYS'
                    ? 'bg-white text-black font-bold'
                    : 'bg-[#1D1D1D] text-white/65 hover:bg-[#2D2D2D] border border-white/5'
                }`}
                type="button"
              >
                週一 ~ 週五
              </button>
              <button
                id="btn-repeat-daily"
                onClick={() => onUpdateConfig({ repeat: 'DAILY' })}
                className={`px-3 py-1.5 text-[9px] font-mono tracking-wider uppercase transition-all ${
                  alarmConfig.repeat === 'DAILY'
                    ? 'bg-white text-black font-bold'
                    : 'bg-[#1D1D1D] text-white/65 hover:bg-[#2D2D2D] border border-white/5'
                }`}
                type="button"
              >
                每日
              </button>
            </div>
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-2">
          {/* Sounds */}
          <div className="flex justify-between items-center bg-[#151515] border border-white/5 p-3.5">
            <div className="flex items-center space-x-3">
              <div className={`p-2 ${alarmConfig.soundEnabled ? 'bg-[#3B82F6]/10 text-[#3B82F6]' : 'bg-white/5 text-white/30'}`}>
                <Bell size={16} />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white">啟動鈴聲</div>
                <div className="text-[9px] font-mono uppercase tracking-tight text-white/30">Lofi Morning Alarm</div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                id="chk-sound"
                type="checkbox"
                checked={alarmConfig.soundEnabled}
                onChange={(e) => onUpdateConfig({ soundEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-8 h-4 bg-[#2D2D2D] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#3B82F6]"></div>
            </label>
          </div>

          {/* Vibration */}
          <div className="flex justify-between items-center bg-[#151515] border border-white/5 p-3.5">
            <div className="flex items-center space-x-3">
              <div className={`p-2 ${alarmConfig.vibrateEnabled ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/5 text-white/30'}`}>
                <Radio size={16} className="animate-pulse" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white">超神醒腦震動</div>
                <div className="text-[9px] font-mono uppercase tracking-tight text-white/30">High Frequency Pulse</div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                id="chk-vibrate"
                type="checkbox"
                checked={alarmConfig.vibrateEnabled}
                onChange={(e) => onUpdateConfig({ vibrateEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-8 h-4 bg-[#2D2D2D] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#3B82F6]"></div>
            </label>
          </div>
        </div>

        {/* Custom functional preview items */}
        <div className="bg-[#151515] border border-white/5 p-3.5">
          <div className="text-left font-mono text-[9px] uppercase tracking-widest text-[#3B82F6] mb-2">Morning Routine Cycle</div>
          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col items-center bg-[#1A1A1A] p-2 border border-white/5">
              <div className="w-7 h-7 rounded-full bg-white/5 text-white flex items-center justify-center mb-1">
                <Sparkles size={12} />
              </div>
              <span className="text-[9px] font-bold text-white">數學解鎖</span>
              <span className="text-[7px] text-white/40 mt-0.5 text-center">響鈴時算術醒腦</span>
            </div>
            <div className="flex flex-col items-center bg-[#1A1A1A] p-2 border border-white/5">
              <div className="w-7 h-7 rounded-full bg-white/5 text-[#3B82F6] flex items-center justify-center mb-1">
                <Shirt size={12} />
              </div>
              <span className="text-[9px] font-bold text-[#3B82F6]">風格搭配</span>
              <span className="text-[7px] text-white/40 mt-0.5 text-center">推薦四款潮裝</span>
            </div>
            <div className="flex flex-col items-center bg-[#1A1A1A] p-2 border border-white/5">
              <div className="w-7 h-7 rounded-full bg-white/5 text-white flex items-center justify-center mb-1">
                <Compass size={12} />
              </div>
              <span className="text-[9px] font-bold text-white">學餐輪盤</span>
              <span className="text-[7px] text-white/40 mt-0.5 text-center">定位美食距離</span>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-4">
        <button
          id="btn-save-alarm"
          onClick={handleSave}
          className="w-full bg-[#3B82F6] hover:bg-blue-600 text-white font-bold font-mono uppercase tracking-[0.15em] py-3 px-4 shadow-md cursor-pointer hover:shadow-lg transition-all text-center flex items-center justify-center space-x-2 text-xs"
          type="button"
        >
          <span>儲存鬧鐘設定</span>
          <span className="text-[9px] bg-white text-black font-bold px-1.5 py-0.5 tracking-tight">Active</span>
        </button>
      </div>
    </div>
  );

};
