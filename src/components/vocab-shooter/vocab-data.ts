import { getVocabSubset, type VocabEntry } from '@/data/vocabulary/masterVocabulary';
import { getWeekIds } from '@/data/vocabulary/weeklyVocabSets';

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

export const VOCAB: VocabItem[] = getVocabSubset(getWeekIds('level1-week1')).map(
  (entry: VocabEntry): VocabItem => ({
    word:     entry.word,
    japanese: entry.japanese,
    example:  entry.examples[0],
  })
);
