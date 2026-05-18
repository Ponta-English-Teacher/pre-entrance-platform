'use client';

import Link from 'next/link';
import { RotateCcw, LayoutDashboard, Star } from 'lucide-react';
import type { GameResult } from './vocab-data';

interface Props {
  result: GameResult;
  onPlayAgain: () => void;
}

function getMessage(accuracy: number): string {
  if (accuracy >= 90) return 'Outstanding! Your vocabulary recognition is razor-sharp.';
  if (accuracy >= 75) return 'Excellent work! You responded quickly and accurately.';
  if (accuracy >= 55) return 'Great effort! Keep practising and your speed will improve.';
  if (accuracy >= 35) return 'Good start. These words will become more familiar with practice.';
  return "Don't give up — every session strengthens your vocabulary recall.";
}

function getStars(accuracy: number): number {
  if (accuracy >= 80) return 3;
  if (accuracy >= 55) return 2;
  return 1;
}

export default function EndScreen({ result, onPlayAgain }: Props) {
  const { score, bestCombo, correct, total } = result;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const stars = getStars(accuracy);
  const message = getMessage(accuracy);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950 to-purple-950 flex flex-col items-center justify-center p-6">

      {/* Stars */}
      <div className="flex gap-2 mb-6">
        {[1, 2, 3].map(n => (
          <Star
            key={n}
            className={`w-10 h-10 transition-all ${
              n <= stars ? 'text-yellow-400 fill-yellow-400' : 'text-slate-700 fill-slate-700'
            }`}
          />
        ))}
      </div>

      {/* Main card */}
      <div className="w-full max-w-sm bg-white/10 backdrop-blur-sm border border-white/15 rounded-3xl p-8 shadow-2xl mb-6">
        <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest text-center mb-1">
          Game Over
        </p>
        <div
          className="text-6xl font-black text-white text-center mb-1"
          style={{ textShadow: '0 0 30px rgba(99,102,241,0.7)' }}
        >
          {score}
        </div>
        <p className="text-slate-400 text-sm text-center mb-6">points</p>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Accuracy', value: `${accuracy}%` },
            { label: 'Best Combo', value: `×${bestCombo}` },
            { label: 'Answered', value: `${correct}/${total}` },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white/8 rounded-xl p-3 text-center border border-white/10">
              <div className="text-lg font-black text-white">{value}</div>
              <div className="text-xs text-slate-400 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Accuracy bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Accuracy</span><span>{accuracy}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-400 rounded-full transition-all duration-700"
              style={{ width: `${accuracy}%` }}
            />
          </div>
        </div>

        <p className="text-sm text-slate-300 text-center leading-relaxed italic">
          &ldquo;{message}&rdquo;
        </p>
      </div>

      {/* Buttons */}
      <div className="w-full max-w-sm space-y-3">
        <button
          onClick={onPlayAgain}
          className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white font-bold text-base rounded-2xl transition-all shadow-lg"
        >
          <RotateCcw className="w-4 h-4" />
          Play Again
        </button>
        <Link
          href="/dashboard"
          className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold rounded-xl transition-all text-sm"
        >
          <LayoutDashboard className="w-4 h-4" />
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
