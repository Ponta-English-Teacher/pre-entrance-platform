'use client';

import { useState } from 'react';
import { ChevronRight, Zap } from 'lucide-react';
import { VOCAB } from './vocab-data';

interface Props { onComplete: () => void }

export default function FlashCards({ onComplete }: Props) {
  const [idx, setIdx] = useState(0);

  const isLast = idx === VOCAB.length - 1;
  const card   = VOCAB[idx];

  function handleNext() {
    if (isLast) {
      onComplete();
    } else {
      setIdx(idx + 1);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950 to-purple-950 flex flex-col items-center justify-center p-6">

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
      <div className="w-full max-w-sm">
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
        </div>
      </div>

      {/* Action */}
      <div className="mt-8 w-full max-w-sm space-y-3">
        {isLast ? (
          <button
            onClick={handleNext}
            className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white font-bold text-lg rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5" />
            Start Reaction Game
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold rounded-xl transition-all"
          >
            Next card
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
        <p className="text-center text-xs text-slate-500">
          {idx + 1} / {VOCAB.length}
        </p>
      </div>
    </div>
  );
}
