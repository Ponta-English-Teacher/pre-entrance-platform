'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronRight, Zap } from 'lucide-react';
import { VOCAB } from './vocab-data';

interface Props { onComplete: () => void }

const AUTO_MS = 2600;

export default function FlashCards({ onComplete }: Props) {
  const [idx, setIdx]   = useState(0);
  const [fading, setFading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isLast = idx === VOCAB.length - 1;
  const card   = VOCAB[idx];

  const advance = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (isLast) { onComplete(); return; }
    setFading(true);
    setTimeout(() => { setIdx(i => i + 1); setFading(false); }, 220);
  };

  useEffect(() => {
    timerRef.current = setTimeout(advance, AUTO_MS);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950 to-purple-950 flex flex-col items-center justify-center p-6">
      <style>{`
        @keyframes card-enter {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes bar-fill {
          from { width: 0%;   }
          to   { width: 100%; }
        }
      `}</style>

      {/* Label */}
      <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-6">
        Today&apos;s Vocabulary · Week 1
      </p>

      {/* Progress dots */}
      <div className="flex items-center gap-2 mb-8">
        {VOCAB.map((_, i) => (
          <div
            key={i}
            className={`rounded-full transition-all duration-300 ${
              i === idx
                ? 'w-7 h-2.5 bg-indigo-400'
                : i < idx
                ? 'w-2.5 h-2.5 bg-indigo-700'
                : 'w-2.5 h-2.5 bg-slate-700'
            }`}
          />
        ))}
      </div>

      {/* Card */}
      <div
        key={idx}
        className={`w-full max-w-sm transition-opacity duration-200 ${fading ? 'opacity-0' : 'opacity-100'}`}
        style={{ animation: 'card-enter 0.3s ease-out' }}
      >
        <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-3xl p-8 shadow-2xl">
          <div
            className="text-5xl font-black text-white text-center mb-2 tracking-tight"
            style={{ textShadow: '0 0 30px rgba(99,102,241,0.7)' }}
          >
            {card.word}
          </div>

          <div className="text-2xl text-indigo-200 font-semibold text-center mb-6">
            {card.japanese}
          </div>

          <div className="bg-white/8 rounded-xl p-4 border border-white/10">
            <p className="text-sm text-slate-300 italic text-center leading-relaxed">
              &ldquo;{card.example}&rdquo;
            </p>
          </div>

          {/* Auto-advance progress bar */}
          <div className="mt-6 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              key={`bar-${idx}`}
              className="h-full bg-indigo-400 rounded-full"
              style={{ animation: `bar-fill ${AUTO_MS}ms linear forwards` }}
            />
          </div>
        </div>
      </div>

      {/* Action */}
      <div className="mt-8 w-full max-w-sm space-y-3">
        {isLast ? (
          <button
            onClick={onComplete}
            className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white font-bold text-lg rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5" />
            Start Reaction Game
          </button>
        ) : (
          <button
            onClick={advance}
            className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold rounded-xl transition-all"
          >
            Next card
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
        <p className="text-center text-xs text-slate-500">
          {idx + 1} / {VOCAB.length} · auto-advancing
        </p>
      </div>
    </div>
  );
}
