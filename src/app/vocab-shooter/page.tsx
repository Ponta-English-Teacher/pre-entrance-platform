'use client';

import { useState } from 'react';
import FlashCards from '@/components/vocab-shooter/FlashCards';
import GameArena  from '@/components/vocab-shooter/GameArena';
import EndScreen  from '@/components/vocab-shooter/EndScreen';
import type { GameResult } from '@/components/vocab-shooter/vocab-data';

type Stage = 'flash' | 'game' | 'end';

export default function VocabShooterPage() {
  const [stage,  setStage]  = useState<Stage>('flash');
  const [result, setResult] = useState<GameResult>({ score: 0, bestCombo: 0, correct: 0, total: 0 });

  return (
    <div className="min-h-screen">
      {stage === 'flash' && (
        <FlashCards onComplete={() => setStage('game')} />
      )}
      {stage === 'game' && (
        <GameArena onEnd={(r) => { setResult(r); setStage('end'); }} />
      )}
      {stage === 'end' && (
        <EndScreen result={result} onPlayAgain={() => setStage('game')} />
      )}
    </div>
  );
}
