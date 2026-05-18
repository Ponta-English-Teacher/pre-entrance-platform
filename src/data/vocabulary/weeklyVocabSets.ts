/**
 * Weekly Vocabulary Sets
 *
 * Maps each level/week to the subset of master vocabulary IDs assigned for that week.
 * Activity systems (vocab-shooter, flashcards, dictation, etc.) should import
 * from here rather than hardcoding ID arrays directly.
 *
 * To change which words a week uses, edit only this file.
 */

export interface WeeklyVocabSet {
  level:  number;
  week:   number;
  ids:    string[];
}

export const WEEKLY_VOCAB_SETS: Record<string, WeeklyVocabSet> = {
  'level1-week1': { level: 1, week: 1, ids: ['v0001', 'v0002', 'v0003', 'v0004', 'v0005', 'v0006'] },
  'level1-week2': { level: 1, week: 2, ids: ['v0007', 'v0008', 'v0009', 'v0010', 'v0011', 'v0012'] },
  'level1-week3': { level: 1, week: 3, ids: ['v0013', 'v0014', 'v0015', 'v0016', 'v0017', 'v0018'] },
  'level1-week4': { level: 1, week: 4, ids: ['v0019', 'v0020', 'v0021', 'v0022', 'v0023', 'v0024'] },
  'level1-week5': { level: 1, week: 5, ids: ['v0025', 'v0026', 'v0027', 'v0028', 'v0029', 'v0030'] },
};

/** Return the IDs for a given level/week key, or an empty array if not found. */
export function getWeekIds(key: string): string[] {
  return WEEKLY_VOCAB_SETS[key]?.ids ?? [];
}
