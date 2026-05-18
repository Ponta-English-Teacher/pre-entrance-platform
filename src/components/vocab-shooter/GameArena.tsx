'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { VOCAB, type VocabItem, type GameResult } from './vocab-data';

interface Props { onEnd: (r: GameResult) => void }

const BUBBLE_GRADIENTS = [
  'from-blue-500 to-indigo-600',
  'from-purple-500 to-violet-600',
  'from-teal-500 to-emerald-600',
  'from-rose-500 to-pink-600',
];
const BUBBLE_GLOWS = [
  '0 0 22px 3px rgba(99,102,241,0.45)',
  '0 0 22px 3px rgba(168,85,247,0.45)',
  '0 0 22px 3px rgba(20,184,166,0.45)',
  '0 0 22px 3px rgba(244,63,94,0.45)',
];
const TOTAL_TIME = 60;

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function GameArena({ onEnd }: Props) {
  const [timeLeft,     setTimeLeft]    = useState(TOTAL_TIME);
  const [score,        setScore]       = useState(0);
  const [combo,        setCombo]       = useState(0);
  const [bestCombo,    setBestCombo]   = useState(0);
  const [correctCount, setCorrectCount]= useState(0);
  const [totalCount,   setTotalCount]  = useState(0);
  const [currentQ,     setCurrentQ]    = useState<VocabItem>(VOCAB[0]);
  const [options,      setOptions]     = useState<string[]>([]);
  const [locked,       setLocked]      = useState(false);
  const [feedback,     setFeedback]    = useState<{ word: string; ok: boolean } | null>(null);
  const [scoreFlash,   setScoreFlash]  = useState<string | null>(null);
  const [comboFlash,   setComboFlash]  = useState(false);

  // Refs so timer effect always reads latest stats
  const scoreRef   = useRef(0);
  const bestRef    = useRef(0);
  const correctRef = useRef(0);
  const totalRef   = useRef(0);
  const onEndRef   = useRef(onEnd);
  useEffect(() => { onEndRef.current = onEnd; }, [onEnd]);

  const nextQuestion = useCallback(() => {
    const q = VOCAB[Math.floor(Math.random() * VOCAB.length)];
    const distractors = shuffle(VOCAB.filter(v => v.word !== q.word)).slice(0, 3);
    setCurrentQ(q);
    setOptions(shuffle([...distractors.map(v => v.word), q.word]));
    setFeedback(null);
  }, []);

  // Initial question
  useEffect(() => { nextQuestion(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      onEndRef.current({
        score:     scoreRef.current,
        bestCombo: bestRef.current,
        correct:   correctRef.current,
        total:     totalRef.current,
      });
      return;
    }
    const id = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft]);

  const handleClick = (word: string) => {
    if (locked) return;
    setLocked(true);

    const ok = word === currentQ.word;
    setFeedback({ word, ok });

    if (ok) {
      const newCombo  = combo + 1;
      const bonus     = newCombo >= 5 ? 10 : newCombo >= 3 ? 5 : 0;
      const pts       = 10 + bonus;
      const ns = score + pts;
      const nb = Math.max(bestCombo, newCombo);
      const nc = correctCount + 1;
      const nt = totalCount + 1;

      setScore(ns);        scoreRef.current   = ns;
      setCombo(newCombo);
      setBestCombo(nb);    bestRef.current    = nb;
      setCorrectCount(nc); correctRef.current = nc;
      setTotalCount(nt);   totalRef.current   = nt;

      setScoreFlash(`+${pts}`);
      setComboFlash(true);
      setTimeout(() => { setScoreFlash(null); setComboFlash(false); }, 650);
    } else {
      setCombo(0);
      const nt = totalCount + 1;
      setTotalCount(nt); totalRef.current = nt;
    }

    setTimeout(() => { nextQuestion(); setLocked(false); }, 580);
  };

  const timerPct = (timeLeft / TOTAL_TIME) * 100;
  const timerColor = timeLeft <= 10 ? '#f87171' : timeLeft <= 20 ? '#fb923c' : '#818cf8';

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950 to-purple-950 flex flex-col select-none">
      <style>{`
        @keyframes bubble-bob {
          0%, 100% { transform: translateY(0px);    }
          50%      { transform: translateY(-10px);  }
        }
        @keyframes bubble-correct {
          0%   { transform: scale(1);    }
          35%  { transform: scale(1.18); }
          65%  { transform: scale(0.93); }
          100% { transform: scale(1);    }
        }
        @keyframes bubble-wrong {
          0%, 100% { transform: translateX(0);    }
          20%      { transform: translateX(-9px); }
          50%      { transform: translateX(9px);  }
          80%      { transform: translateX(-5px); }
        }
        @keyframes score-float {
          0%   { opacity: 1; transform: translateY(0)     scale(1);   }
          100% { opacity: 0; transform: translateY(-44px) scale(1.25); }
        }
        @keyframes combo-pop {
          0%, 100% { transform: scale(1);    }
          45%      { transform: scale(1.38); }
        }
      `}</style>

      {/* Timer bar */}
      <div className="h-1.5 bg-slate-800 w-full flex-shrink-0">
        <div
          className="h-full rounded-r-full transition-all duration-1000 ease-linear"
          style={{ width: `${timerPct}%`, background: `linear-gradient(to right, ${timerColor}, #a78bfa)` }}
        />
      </div>

      {/* Top stats bar */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2 flex-shrink-0">
        {/* Timer */}
        <div className="text-center">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Time</div>
          <div
            className="text-3xl font-black tabular-nums leading-none"
            style={{ color: timerColor, animation: timeLeft <= 10 ? 'combo-pop 1s ease-in-out infinite' : 'none' }}
          >
            {timeLeft}
          </div>
        </div>

        {/* Score */}
        <div className="text-center relative">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Score</div>
          <div className="text-3xl font-black text-white tabular-nums leading-none">{score}</div>
          {scoreFlash && (
            <span
              className="absolute -top-5 left-1/2 -translate-x-1/2 text-emerald-300 font-black text-lg pointer-events-none whitespace-nowrap"
              style={{ animation: 'score-float 0.65s ease-out forwards' }}
            >
              {scoreFlash}
            </span>
          )}
        </div>

        {/* Combo */}
        <div className="text-center">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Combo</div>
          <div
            className={`text-3xl font-black tabular-nums leading-none ${
              combo >= 5 ? 'text-yellow-400' : combo >= 3 ? 'text-orange-400' : 'text-white'
            }`}
            style={{ animation: comboFlash ? 'combo-pop 0.3s ease-out' : 'none' }}
          >
            {combo > 0 ? `×${combo}` : '—'}
          </div>
        </div>
      </div>

      {/* Target word */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 gap-8 py-4">
        <div className="text-center">
          <p className="text-xs text-indigo-400 font-semibold uppercase tracking-widest mb-3">
            Which English word?
          </p>
          <div
            className="text-7xl font-black text-white leading-none"
            style={{ textShadow: '0 0 40px rgba(99,102,241,0.8), 0 0 80px rgba(99,102,241,0.3)' }}
          >
            {currentQ.japanese}
          </div>
        </div>

        {/* Feedback message */}
        <div className="h-8 flex items-center justify-center">
          {feedback && (
            <p className={`text-base font-bold tracking-wide ${feedback.ok ? 'text-emerald-300' : 'text-red-300'}`}>
              {feedback.ok
                ? 'Correct!'
                : `Wrong. The answer was: ${currentQ.word} (${currentQ.japanese})`}
            </p>
          )}
        </div>

        {/* Bubble grid */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
          {options.map((word, i) => {
            const isClicked = feedback?.word === word;
            const correct   = isClicked && feedback?.ok;
            const wrong     = isClicked && !feedback?.ok;

            return (
              <button
                key={`${word}-${i}`}
                onClick={() => handleClick(word)}
                disabled={locked}
                className={`
                  py-5 px-3 rounded-2xl text-base font-bold text-white
                  bg-gradient-to-br border border-white/20
                  disabled:cursor-default
                  transition-colors duration-200
                  ${correct ? 'from-emerald-400 to-green-500'
                  : wrong   ? 'from-red-500 to-rose-600'
                  : BUBBLE_GRADIENTS[i % 4]}
                  ${!locked ? 'hover:brightness-110' : ''}
                `}
                style={{
                  boxShadow: correct
                    ? '0 0 32px 8px rgba(52,211,153,0.65)'
                    : wrong
                    ? '0 0 20px 4px rgba(239,68,68,0.55)'
                    : BUBBLE_GLOWS[i % 4],
                  animation: correct
                    ? 'bubble-correct 0.55s ease-out forwards'
                    : wrong
                    ? 'bubble-wrong 0.5s ease-out forwards'
                    : `bubble-bob 2.6s ease-in-out ${i * 0.45}s infinite`,
                }}
              >
                {word}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom hint */}
      {combo >= 3 && (
        <div className="text-center pb-4 flex-shrink-0">
          <span className="text-xs font-semibold text-orange-400">
            {combo >= 5 ? '🔥 On fire! +10 bonus' : '⚡ Combo! +5 bonus'}
          </span>
        </div>
      )}
    </div>
  );
}
