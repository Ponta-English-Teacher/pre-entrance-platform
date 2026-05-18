import { getVocabSubset, type VocabEntry } from '@/data/vocabulary/masterVocabulary';

export interface VocabItem {
  word: string;
  japanese: string;
  example: string;
}

export interface GameResult {
  score: number;
  bestCombo: number;
  correct: number;
  total: number;
}

// Week 1 shooter subset — drawn from the master vocabulary (v0001–v0006)
const SHOOTER_WEEK1_IDS = ['v0001', 'v0002', 'v0003', 'v0004', 'v0005', 'v0006'];

export const VOCAB: VocabItem[] = getVocabSubset(SHOOTER_WEEK1_IDS).map(
  (entry: VocabEntry): VocabItem => ({
    word:     entry.word,
    japanese: entry.japanese,
    example:  entry.examples[0],
  })
);
