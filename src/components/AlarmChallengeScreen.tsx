/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

interface AlarmChallengeProps {
  mathChallenge: {
    num1: number;
    num2: number;
    operator: string;
    answer: string;
    attempts: number;
    isCorrect: boolean;
  };
  onSubmit: (userAnswer: string) => void;
  onBypass: () => void;
}

export const AlarmChallengeScreen: React.FC<AlarmChallengeProps> = ({
  mathChallenge,
  onSubmit,
  onBypass
}) => {
  const [userInput, setUserInput] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isPlayingSound, setIsPlayingSound] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Play a mock synthesizer alarm beep using Web Audio API (highly impressive & authentic!)
  useEffect(() => {
    if (isPlayingSound && !mathChallenge.isCorrect) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          const ctx = new AudioContextClass();
          audioCtxRef.current = ctx;

          // Beep pattern
          let state = false;
          const playBeep = () => {
            if (!ctx || ctx.state === 'closed') return;
            state = !state;
            if (state) {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(880, ctx.currentTime); // high pitched beep
              gain.gain.setValueAtTime(0.08, ctx.currentTime);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start();
              osc.stop(ctx.currentTime + 0.12);
            }
          };

          oscIntervalRef.current = setInterval(playBeep, 500);
        }
      } catch (err) {
        console.warn('Audio API failed to start:', err);
      }
    }

    return () => {
      if (oscIntervalRef.current) clearInterval(oscIntervalRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, [isPlayingSound, mathChallenge.isCorrect]);

  const toggleSound = () => {
    setIsPlayingSound(!isPlayingSound);
  };

  const handleKeyPress = (val: string) => {
    if (mathChallenge.isCorrect) return;

    if (val === 'back') {
      setUserInput(prev => prev.slice(0, -1));
    } else if (val === 'clear') {
      setUserInput('');
    } else {
      if (userInput.length < 5) {
        setUserInput(prev => prev + val);
      }
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!userInput) return;

    const expected = String(mathChallenge.num1 + mathChallenge.num2);
    if (userInput.trim() === expected) {
      onSubmit(userInput);
    } else {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      setUserInput('');
      onSubmit(userInput);
    }
  };

  const expectedAnswer = String(mathChallenge.num1 + mathChallenge.num2);

  return (
    <div className={`flex flex-col h-full bg-[#0F0F0F] text-[#F5F5F5] p-5 justify-between font-sans relative overflow-y-auto ${isShaking ? 'animate-[shake_0.5s_infinite]' : ''}`}>
      
      {/* CSS keyframe for shaking */}
      <style>{`
        @keyframes shake {
          0% { transform: translateX(0); }
          12% { transform: translateX(-6px) rotate(-1deg); }
          37% { transform: translateX(5px) rotate(1deg); }
          62% { transform: translateX(-4px) rotate(-1deg); }
          87% { transform: translateX(4px) rotate(1deg); }
          100% { transform: translateX(0); }
        }
      `}</style>

      {/* Ringing Sound Controller */}
      <div className="absolute top-3 right-3 z-10">
        <button
          id="btn-toggle-ring-sound"
          onClick={toggleSound}
          className={`p-2 rounded-full transition-all ${isPlayingSound ? 'bg-amber-500/10 text-amber-400' : 'bg-white/5 text-white/30'}`}
          type="button"
          title={isPlayingSound ? '靜音' : '播放'}
        >
          {isPlayingSound ? <Volume2 size={15} className="animate-bounce" /> : <VolumeX size={15} />}
        </button>
      </div>

      <div className="space-y-4 text-center mt-6">
        {/* Ringing Title */}
        <div className="flex flex-col items-center">
          <div className="text-4xl font-black tracking-widest font-mono text-[#3B82F6] animate-pulse">
            07:00
          </div>
          <div className="text-amber-400 font-bold text-xs tracking-widest uppercase font-mono mt-1 flex items-center space-x-1">
            <span className="inline-block animate-bounce">⚡</span>
            <span>Ringing Alarm Active</span>
            <span className="inline-block animate-bounce">⚡</span>
          </div>
        </div>

        {/* Puzzle Box */}
        <div className="bg-[#151515] border border-white/5 p-4 relative">
          <div className="text-[10px] font-mono tracking-widest text-[#3B82F6] mb-1 uppercase font-semibold">
            Solve math puzzle to unlock
          </div>
          <p className="text-[11px] text-white/50">動動腦，徹底喚醒腦細胞！🧠</p>

          <div className="my-3 py-3 bg-[#0E0E0E] border border-white/5 flex flex-col justify-center items-center">
            <div className="text-2xl font-bold font-mono tracking-wider text-[#F5F5F5] mb-2">
              {mathChallenge.num1} + {mathChallenge.num2} = <span className="text-amber-400 font-black">?</span>
            </div>
            
            {/* Answer Display Grid */}
            <div className="min-h-[44px] flex justify-center items-center px-4 w-full">
              {userInput ? (
                <span className="text-3xl font-bold font-mono text-emerald-400 tracking-widest">
                  {userInput}
                </span>
              ) : (
                <span className="text-white/30 text-[10px] uppercase font-mono tracking-wide">
                  Wait Keypad Input
                </span>
              )}
            </div>
          </div>
          
          {mathChallenge.attempts > 1 && !mathChallenge.isCorrect && (
            <div className="text-[10px] text-rose-400 font-mono uppercase tracking-tight">
              Wrong answer. Keep calculating!
            </div>
          )}
          
          {mathChallenge.isCorrect && (
            <div className="text-xs text-emerald-400 font-mono tracking-tight flex items-center justify-center space-x-1 uppercase">
              <span>🎉 Passed! Unlock success</span>
            </div>
          )}
        </div>
      </div>

      {/* Numeric Keypad Grid */}
      <div className="my-3 space-y-1.5">
        <div className="grid grid-cols-3 gap-1.5">
          {['1', '2', '3'].map(k => (
            <button
              id={`btn-key-${k}`}
              key={k}
              onClick={() => handleKeyPress(k)}
              className="bg-[#151515] hover:bg-[#222] active:bg-[#333] border border-white/5 py-2.5 text-lg font-bold font-mono transition-all text-center focus:outline-none text-white cursor-pointer"
              type="button"
            >
              {k}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {['4', '5', '6'].map(k => (
            <button
              id={`btn-key-${k}`}
              key={k}
              onClick={() => handleKeyPress(k)}
              className="bg-[#151515] hover:bg-[#222] active:bg-[#333] border border-white/5 py-2.5 text-lg font-bold font-mono transition-all text-center focus:outline-none text-white cursor-pointer"
              type="button"
            >
              {k}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {['7', '8', '9'].map(k => (
            <button
              id={`btn-key-${k}`}
              key={k}
              onClick={() => handleKeyPress(k)}
              className="bg-[#151515] hover:bg-[#222] active:bg-[#333] border border-white/5 py-2.5 text-lg font-bold font-mono transition-all text-center focus:outline-none text-white cursor-pointer"
              type="button"
            >
              {k}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <button
            id="btn-key-back"
            onClick={() => handleKeyPress('back')}
            className="bg-[#151515] hover:bg-[#222] active:bg-[#333] border border-white/5 py-2.5 flex items-center justify-center font-mono transition-all focus:outline-none text-white cursor-pointer"
            type="button"
            title="退格"
          >
            <span className="text-lg">⌫</span>
          </button>
          <button
            id="btn-key-0"
            onClick={() => handleKeyPress('0')}
            className="bg-[#151515] hover:bg-[#222] active:bg-[#333] border border-white/5 py-2.5 text-lg font-bold font-mono transition-all text-center focus:outline-none text-white cursor-pointer"
            type="button"
          >
            0
          </button>
          <button
            id="btn-key-clear"
            onClick={() => handleKeyPress('clear')}
            className="bg-rose-950/20 hover:bg-rose-900/30 text-rose-400 border border-rose-950/40 py-2.5 text-xs font-bold transition-all text-center focus:outline-none cursor-pointer font-mono uppercase"
            type="button"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Submission Panel */}
      <div className="space-y-2 mt-2">
        <button
          id="btn-submit-answer"
          onClick={() => handleSubmit()}
          disabled={userInput === '' || mathChallenge.isCorrect}
          className={`w-full py-3 px-4 text-xs font-bold font-mono uppercase tracking-widest transition-all focus:outline-none ${
            mathChallenge.isCorrect
              ? 'bg-emerald-600/30 text-white/55 cursor-not-allowed border border-emerald-500/25'
              : userInput === ''
                ? 'bg-[#151515] text-white/30 cursor-not-allowed border border-white/5'
                : 'bg-white text-black hover:bg-slate-200 cursor-pointer'
          }`}
          type="button"
        >
          Verify Answer
        </button>

        <button
          id="btn-close-alarm"
          onClick={onBypass}
          disabled={!mathChallenge.isCorrect}
          className={`w-full py-2.5 px-4 text-xs font-bold font-mono uppercase tracking-widest border transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
            mathChallenge.isCorrect
              ? 'bg-[#3B82F6] text-white border-blue-500'
              : 'bg-[#151515]/30 text-white/20 border-white/5 cursor-not-allowed'
          }`}
          type="button"
        >
          <span>🔒 Turn Off Alarm</span>
        </button>

        {/* Development Helper Cheat Button */}
        <div className="text-center">
          <button
            id="btn-cheat-unlock"
            onClick={() => {
              setUserInput(expectedAnswer);
              onSubmit(expectedAnswer);
            }}
            className="text-[9px] font-mono tracking-widest uppercase text-white/30 hover:text-white/60 decoration-dotted underline cursor-pointer"
            type="button"
          >
            Campus Cheat (Auto: {expectedAnswer})
          </button>
        </div>
      </div>


    </div>
  );
};
