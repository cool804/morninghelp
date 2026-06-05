/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppScreen, AppState, ClothingStyle, ClothingCombo, BreakfastOption, AlarmConfig } from './types';
import { getComboByStyle } from './data/mockData';

// Subcomponents
import { AlarmSetupScreen } from './components/AlarmSetupScreen';
import { AlarmChallengeScreen } from './components/AlarmChallengeScreen';
import { HomeScreen } from './components/HomeScreen';
import { OutfitScreen } from './components/OutfitScreen';
import { BreakfastScreen } from './components/BreakfastScreen';
import { ResultScreen } from './components/ResultScreen';

// Lucide icons for desktop wrappers
import { 
  Sparkles, Coffee, BookOpen, Clock, Zap, Target, Bookmark, 
  ChevronRight, Smartphone, ExternalLink, HelpCircle, RefreshCcw, Bell
} from 'lucide-react';

export default function App() {
  // Initialization of state
  const initialStyle: ClothingStyle = 'SIMPLE';
  const initialOutfit: ClothingCombo = getComboByStyle(initialStyle);

  const [state, setState] = useState<AppState>({
    currentScreen: AppScreen.ALARM_SETUP,
    alarmConfig: {
      hours: 7,
      minutes: 0,
      repeat: 'WEEKDAYS',
      soundEnabled: true,
      vibrateEnabled: true
    },
    isAlarmRinging: false,
    mathChallenge: {
      num1: 18,
      num2: 7,
      operator: '+',
      answer: '',
      attempts: 0,
      isCorrect: false
    },
    selectedStyle: initialStyle,
    selectedOutfit: initialOutfit,
    selectedBreakfast: null,
    morningProgress: {
      alarmCompleted: false,
      outfitCompleted: false,
      breakfastCompleted: false
    }
  });

  const [timeStr, setTimeStr] = useState('09:41');

  // Real-time local clock in simulated phone header
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      setTimeStr(`${hrs}:${mins}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Update Alarm config
  const handleUpdateAlarmConfig = (cfg: Partial<AlarmConfig>) => {
    setState(prev => ({
      ...prev,
      alarmConfig: { ...prev.alarmConfig, ...cfg }
    }));
  };

  // Turn Alarm ON -> switch to Screen 2 (Challenge)
  const handleSaveAlarm = () => {
    // Generate a clean math puzzle
    const n1 = 10 + Math.floor(Math.random() * 20); // 10~29
    const n2 = 3 + Math.floor(Math.random() * 9);   // 3~11
    
    setState(prev => ({
      ...prev,
      isAlarmRinging: true,
      mathChallenge: {
        num1: n1,
        num2: n2,
        operator: '+',
        answer: '',
        attempts: 0,
        isCorrect: false
      },
      currentScreen: AppScreen.ALARM_CHALLENGE
    }));
  };

  // Submit algebra answer
  const handleAnswerSubmit = (userVal: string) => {
    const expected = state.mathChallenge.num1 + state.mathChallenge.num2;
    const isAnsCorrect = parseInt(userVal) === expected;

    setState(prev => ({
      ...prev,
      mathChallenge: {
        ...prev.mathChallenge,
        isCorrect: isAnsCorrect,
        attempts: prev.mathChallenge.attempts + 1
      },
      // If correct, let the lock icon unlock of Screen 2
      isAlarmRinging: !isAnsCorrect
    }));
  };

  // Turn off alarm challenge -> transitions to Screen 3 (Home)
  const handleBypassChallenge = () => {
    setState(prev => ({
      ...prev,
      currentScreen: AppScreen.HOME,
      morningProgress: {
        ...prev.morningProgress,
        alarmCompleted: true
      }
    }));
  };

  // Change style -> load default outfit coordinates for that style
  const handleStyleChange = (style: ClothingStyle) => {
    const defaultCombo = getComboByStyle(style);
    setState(prev => ({
      ...prev,
      selectedStyle: style,
      selectedOutfit: defaultCombo
    }));
  };

  // Update clothes items individually
  const handleOutfitChange = (combo: ClothingCombo) => {
    setState(prev => ({
      ...prev,
      selectedOutfit: combo
    }));
  };

  // Confirm clothes combo -> advances progress
  const handleConfirmOutfit = () => {
    setState(prev => ({
      ...prev,
      morningProgress: {
        ...prev.morningProgress,
        outfitCompleted: true
      },
      // Suggest breakfast screen as next step
      currentScreen: AppScreen.HOME
    }));
  };

  // Confirm Breakfast spun item
  const handleSelectBreakfast = (option: BreakfastOption) => {
    setState(prev => ({
      ...prev,
      selectedBreakfast: option
    }));
  };

  const handleConfirmBreakfast = () => {
    setState(prev => ({
      ...prev,
      morningProgress: {
        ...prev.morningProgress,
        breakfastCompleted: true
      },
      currentScreen: AppScreen.RESULT
    }));
  };

  // Reset workflow back to step 1
  const handleResetWorkflow = () => {
    setState(prev => ({
      ...prev,
      currentScreen: AppScreen.ALARM_SETUP,
      morningProgress: {
        alarmCompleted: false,
        outfitCompleted: false,
        breakfastCompleted: false
      },
      selectedBreakfast: null
    }));
  };

  // Navigate explicitly to any of the 6 mockup phases
  const handleDirectNavigation = (screen: AppScreen) => {
    setState(prev => {
      const nextProgress = { ...prev.morningProgress };
      
      // Keep state logical when switching manually via shortcuts
      if (screen === AppScreen.HOME || screen === AppScreen.OUTFIT_MATCH) {
        nextProgress.alarmCompleted = true;
      }
      if (screen === AppScreen.BREAKFAST_ROULETTE) {
        nextProgress.alarmCompleted = true;
        nextProgress.outfitCompleted = true;
      }
      if (screen === AppScreen.RESULT) {
        nextProgress.alarmCompleted = true;
        nextProgress.outfitCompleted = true;
        nextProgress.breakfastCompleted = true;
      }

      return {
        ...prev,
        currentScreen: screen,
        morningProgress: nextProgress
      };
    });
  };

  const formattedAlarmTime = `${String(state.alarmConfig.hours).padStart(2, '0')}:${String(state.alarmConfig.minutes).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#F5F5F5] font-sans flex flex-col justify-between selection:bg-blue-500 selection:text-white relative overflow-x-hidden">
      
      {/* Background Graphic Elements */}
      <div className="absolute -top-20 -right-20 w-96 h-96 border-[1px] border-white/5 rounded-full pointer-events-none z-0"></div>
      <div className="absolute top-40 -left-10 w-64 h-64 border-[1px] border-[#3B82F6]/15 rounded-full pointer-events-none z-0"></div>

      {/* Decorative Floating Label */}
      <div className="absolute top-[45%] right-0 transform rotate-90 translate-x-1/2 flex items-center gap-4 pointer-events-none z-0 hidden xl:flex">
        <div className="h-[1px] w-20 bg-white/10"></div>
        <span className="text-[9px] uppercase tracking-[0.5em] opacity-20 font-mono">Designing the Future of Interaction</span>
      </div>

      {/* 1. Header Banner Panel */}
      <header className="bg-[#0f0f0f]/95 backdrop-blur-md border-b border-white/5 px-6 py-5 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo Brand with Cute Star but styled very high-artistic */}
          <div className="flex items-center space-x-3.5 text-center md:text-left">
            <div className="w-10 h-10 bg-[#F5F5F5] text-black font-black flex items-center justify-center tracking-tighter relative select-none">
              <span className="text-lg">⭐</span>
              <span className="absolute bottom-[-6px] text-[7px] font-mono tracking-widest text-white bg-blue-600 px-1 scale-[0.8]">SAVIOR</span>
            </div>
            <div>
              <div className="text-xl font-bold tracking-tighter flex items-center">
                <span className="bg-white text-black px-1.5 py-0.2 mr-1">NEO</span>STUDIO <span className="text-xs font-serif font-light italic text-[#3B82F6] ml-2">救星系統</span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-50 font-medium">
                Campus Efficiency Core v2.0
              </p>
            </div>
          </div>

          {/* Core modules widgets quick overview on desktop styled matching custom theme */}
          <div className="hidden lg:flex items-center space-x-4">
            <div onClick={() => handleDirectNavigation(AppScreen.ALARM_SETUP)} className="bg-[#151515] hover:bg-[#222] transition-colors border border-white/5 px-4 py-2 cursor-pointer flex items-center space-x-3">
              <span className="text-sm font-mono text-[#3B82F6]">01</span>
              <div className="text-left leading-none">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white">準時起床</div>
                <span className="text-[8px] font-mono opacity-40">ALARM ACTIVE</span>
              </div>
            </div>

            <div onClick={() => handleDirectNavigation(AppScreen.OUTFIT_MATCH)} className="bg-[#151515] hover:bg-[#222] transition-colors border border-white/5 px-4 py-2 cursor-pointer flex items-center space-x-3">
              <span className="text-sm font-serif italic font-light text-[#3B82F6]">02</span>
              <div className="text-left leading-none">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white">穿搭推薦</div>
                <span className="text-[8px] font-mono opacity-40">OUTFIT ENGINE</span>
              </div>
            </div>

            <div onClick={() => handleDirectNavigation(AppScreen.BREAKFAST_ROULETTE)} className="bg-[#151515] hover:bg-[#222] transition-colors border border-white/5 px-4 py-2 cursor-pointer flex items-center space-x-3">
              <span className="text-sm font-mono text-[#3B82F6]">03</span>
              <div className="text-left leading-none">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white">早餐輪盤</div>
                <span className="text-[8px] font-mono opacity-40">ROULETTE SPIN</span>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* 2. Main Workspace Layout */}
      <main className="max-w-7xl mx-auto w-full px-6 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Column: Explanations, interactive guides & step-by-step presets */}
        <section className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
          <div className="bg-[#1A1A1A] border border-white/5 p-6 relative overflow-hidden">
            {/* Design accents */}
            <div className="absolute top-4 right-4 text-[40px] font-serif italic text-white/5 pointer-events-none select-none">FORM</div>
            
            <div className="flex items-center space-x-2.5 mb-3">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#3B82F6] font-bold">Featured Process // 2026</span>
            </div>
            
            <h2 className="text-[42px] leading-[0.85] font-bold tracking-tighter mb-4">
              PURE<br/><span className="italic font-serif text-[#3B82F6] font-light italic">SAVIOR</span>
            </h2>

            <p className="text-[11px] leading-relaxed opacity-50 font-light mb-6">
              早八點名、考前抱佛腳？免驚！此網頁模擬器採用最極致的朝活優化框架，點選右下方手機或快速攻略，體驗專屬大學生的高校效率美學計畫。
            </p>

            {/* Steps interactive list selector */}
            <div className="space-y-2 pt-2">
              <div className="text-[10px] font-mono uppercase tracking-widest opacity-40 mb-3">System Navigation</div>
              
              {[
                { step: 1, title: '設定鬧鐘時間', desc: '微調時間與早晨啟動鈴聲', screen: AppScreen.ALARM_SETUP, emoji: '⏰' },
                { step: 2, title: '鬧鐘算術挑戰', desc: '強制解題清醒腦細胞', screen: AppScreen.ALARM_CHALLENGE, emoji: '⚡' },
                { step: 3, title: '晨間狀態主頁', desc: '首頁儀式進度控制中心', screen: AppScreen.HOME, emoji: '🏠' },
                { step: 4, title: '智慧風格穿搭', desc: '多種潮流風格一鍵切換套用', screen: AppScreen.OUTFIT_MATCH, emoji: '👕' },
                { step: 5, title: '隨機美食輪盤', desc: '定位校園周邊及熱門美味', screen: AppScreen.BREAKFAST_ROULETTE, emoji: '🎡' },
                { step: 6, title: '結果出門指南', desc: '領取校園專屬早餐商家優惠劵', screen: AppScreen.RESULT, emoji: '🚀' },
              ].map((item) => {
                const isActive = state.currentScreen === item.screen;
                return (
                  <button
                    id={`btn-shortcut-step-${item.step}`}
                    key={item.step}
                    onClick={() => handleDirectNavigation(item.screen)}
                    className={`w-full flex items-center justify-between p-3.5 border transition-all text-left cursor-pointer transition-colors ${
                      isActive 
                        ? 'bg-[#F5F5F5] text-black border-white font-bold' 
                        : 'bg-[#151515] hover:bg-[#222222] text-[#F5F5F5]/80 border-white/5'
                    }`}
                    type="button"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-mono font-bold opacity-75">{String(item.step).padStart(2, '0')}</span>
                      <div className="leading-tight">
                        <div className="text-xs font-bold">{item.title}</div>
                        <span className={`text-[9px] font-mono uppercase tracking-tight ${isActive ? 'text-black/55' : 'text-[#F5F5F5]/40'}`}>
                          {item.desc}
                        </span>
                      </div>
                    </div>
                    <ChevronRight size={13} className={isActive ? 'text-black' : 'text-white/30'} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Metrics Statistics card but styled elegant dark wireframe */}
          <div className="bg-[#151515] border border-white/5 p-4 space-y-3">
            <div className="text-[10px] font-mono tracking-widest text-[#3B82F6] uppercase flex items-center space-x-1.5">
              <span>● SYSTEM REPORT V2.0 // STATS</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="border border-white/5 bg-[#0F0F0F] p-3 text-center">
                <span className="text-[9px] uppercase tracking-wider text-white/30 block mb-1">課堂出席率</span>
                <span className="text-xl font-bold font-mono tracking-tighter text-blue-500">98.4%</span>
              </div>
              <div className="border border-white/5 bg-[#0F0F0F] p-3 text-center">
                <span className="text-[9px] uppercase tracking-wider text-white/30 block mb-1">早晨省時</span>
                <span className="text-xl font-bold font-mono tracking-tighter text-white">22.5 mins</span>
              </div>
            </div>
          </div>
        </section>

        {/* Center/Right Column: Phone Mockup Frame sandbox */}
        <section className="lg:col-span-8 flex flex-col items-center justify-center min-h-[640px]">
          
          {/* Smartphone structure styled very premium dark metal */}
          <div className="relative w-full max-w-[350px] aspect-[9/18.5] bg-[#0E0E0E] rounded-[48px] p-4 shadow-2xl border-[3px] border-white/10 ring-[12px] ring-white/5 flex flex-col justify-between overflow-hidden">
            
            {/* Dynamic camera notch cutout */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#0F0F0F] border border-white/5 rounded-full z-30 flex items-center justify-center pointer-events-none">
              {/* Lenses reflection */}
              <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-indigo-950/40 mr-12"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-900/50"></div>
            </div>

            {/* Smart Phone Content Screen inside wrapper */}
            <div className="relative w-full h-full bg-[#121212] rounded-[34px] overflow-hidden flex flex-col z-20 border border-white/5">
              
              {/* Phone Status bar */}
              <div className="bg-[#1A1A1A] text-[#F5F5F5]/70 text-[9px] font-mono px-5 pt-3.5 pb-1 flex justify-between items-center select-none z-10 border-b border-white/5">
                <span className="tracking-tighter font-bold">{timeStr}</span>
                <div className="flex items-center space-x-1.5 opacity-60">
                  <span className="text-[8px] font-bold">5G</span>
                  <span>📶</span>
                  <span className="text-emerald-500">🔋</span>
                </div>
              </div>

              {/* Dynamic screen renderer depending on state */}
              <div className="flex-1 overflow-hidden">
                {state.currentScreen === AppScreen.ALARM_SETUP && (
                  <AlarmSetupScreen 
                    alarmConfig={state.alarmConfig}
                    onUpdateConfig={handleUpdateAlarmConfig}
                    onSave={handleSaveAlarm}
                  />
                )}
                {state.currentScreen === AppScreen.ALARM_CHALLENGE && (
                  <AlarmChallengeScreen 
                    mathChallenge={state.mathChallenge}
                    onSubmit={handleAnswerSubmit}
                    onBypass={handleBypassChallenge}
                  />
                )}
                {state.currentScreen === AppScreen.HOME && (
                  <HomeScreen 
                    progress={state.morningProgress}
                    alarmTime={formattedAlarmTime}
                    selectedStyle={state.selectedStyle}
                    selectedBreakfast={state.selectedBreakfast}
                    onNavigate={handleDirectNavigation}
                  />
                )}
                {state.currentScreen === AppScreen.OUTFIT_MATCH && (
                  <OutfitScreen 
                    selectedStyle={state.selectedStyle}
                    selectedOutfit={state.selectedOutfit}
                    onStyleChange={handleStyleChange}
                    onOutfitChange={handleOutfitChange}
                    onConfirm={handleConfirmOutfit}
                  />
                )}
                {state.currentScreen === AppScreen.BREAKFAST_ROULETTE && (
                  <BreakfastScreen 
                    selectedBreakfast={state.selectedBreakfast}
                    onSelect={handleSelectBreakfast}
                    onConfirm={handleConfirmBreakfast}
                  />
                )}
                {state.currentScreen === AppScreen.RESULT && (
                  <ResultScreen 
                    selectedBreakfast={state.selectedBreakfast}
                    selectedOutfit={state.selectedOutfit}
                    onResetWorkflow={handleResetWorkflow}
                  />
                )}
              </div>

              {/* Bottom Phone Hardware Safe Area Indicator */}
              <div className="bg-[#151515] pt-1.5 pb-3 flex justify-center border-t border-white/5 select-none text-[#F5F5F5]">
                {/* 4 Standard tabs matching screen shortcuts */}
                <div className="grid grid-cols-4 gap-1 w-full px-2 text-center">
                  <button
                    id="btn-phone-tab-home"
                    onClick={() => handleDirectNavigation(AppScreen.HOME)}
                    className={`flex flex-col items-center py-1 transition-colors cursor-pointer ${
                      state.currentScreen === AppScreen.HOME ? 'text-[#3B82F6]' : 'text-white/40 hover:text-white'
                    }`}
                    type="button"
                  >
                    <span className="text-xs">🏠</span>
                    <span className="text-[8px] font-mono uppercase tracking-wide">Home</span>
                  </button>
                  <button
                    id="btn-phone-tab-outfit"
                    onClick={() => handleDirectNavigation(AppScreen.OUTFIT_MATCH)}
                    className={`flex flex-col items-center py-1 transition-colors cursor-pointer ${
                      state.currentScreen === AppScreen.OUTFIT_MATCH ? 'text-[#3B82F6]' : 'text-white/40 hover:text-white'
                    }`}
                    type="button"
                  >
                    <span className="text-xs">👕</span>
                    <span className="text-[8px] font-mono uppercase tracking-wide">Fit</span>
                  </button>
                  <button
                    id="btn-phone-tab-breakfast"
                    onClick={() => handleDirectNavigation(AppScreen.BREAKFAST_ROULETTE)}
                    className={`flex flex-col items-center py-1 transition-colors cursor-pointer ${
                      state.currentScreen === AppScreen.BREAKFAST_ROULETTE ? 'text-[#3B82F6]' : 'text-white/40 hover:text-white'
                    }`}
                    type="button"
                  >
                    <span className="text-xs">🍳</span>
                    <span className="text-[8px] font-mono uppercase tracking-wide">Grub</span>
                  </button>
                  <button
                    id="btn-phone-tab-setting"
                    onClick={() => handleDirectNavigation(AppScreen.ALARM_SETUP)}
                    className={`flex flex-col items-center py-1 transition-colors cursor-pointer ${
                      state.currentScreen === AppScreen.ALARM_SETUP ? 'text-[#3B82F6]' : 'text-white/40 hover:text-white'
                    }`}
                    type="button"
                  >
                    <span className="text-xs font-mono">⚙</span>
                    <span className="text-[8px] font-mono uppercase tracking-wide">Config</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Glowing hardware edge effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-white/0 pointer-events-none rounded-[48px]"></div>
          </div>

          {/* Quick simulation helper controller info */}
          <div className="mt-5 text-center text-[10px] text-white/40 tracking-wider uppercase font-mono max-w-sm">
            <span>💡 TIPS: CLICK </span>
            <span className="text-[#3B82F6] font-bold">"儲存鬧鐘"</span>
            <span> TO TRIGGER RING SIMULATION CHORES.</span>
          </div>
        </section>

      </main>

      {/* 3. Footer Branding Elements styled very elegant minimalist */}
      <footer className="h-20 border-t border-white/5 px-12/6 bg-[#0B0B0B] flex flex-col md:flex-row items-center justify-between text-[10px] tracking-widest text-[#F5F5F5]/30">
        <div className="flex gap-8 uppercase font-bold py-4 md:py-0">
          <span className="hover:text-white transition-colors cursor-pointer">CAMPUS DESIGN</span>
          <span className="text-[#3B82F6] font-serif italic font-light">pure form</span>
          <span className="hover:text-white transition-colors cursor-pointer">ALUMNUS ALLIANCE</span>
        </div>
        <div className="flex items-center gap-4 py-4 md:py-0 font-mono">
          <span>EST. 2026 — SECURE PLATFORM RUNTIME</span>
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        </div>
      </footer>

    </div>
  );
}
