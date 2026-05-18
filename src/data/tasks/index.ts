// Task registry — imports every task file and exports unified arrays.
// When you add a new week or level, import it here and add it to allTasks.

import { grammarL1W1 }     from './grammar/level1/week1';
import { vocabL1W1 }        from './vocabulary/level1/week1';
import { dictationL1W1 }    from './dictation/level1/week1';
import { readingL1W1 }      from './reading/level1/week1';
import { radioL1W1 }        from './radio/level1/week1';
import { writingL1W1 }      from './writing/level1/week1';
import { translationL1W1 }  from './translation/level1/week1';
import { week1Plan }        from '../weeklyPlans/week1';

// ── Master task list ───────────────────────────────────────────────────────
// Add new task objects here as content grows.

export const allTasks = [
  grammarL1W1,
  vocabL1W1,
  dictationL1W1,
  readingL1W1,
  radioL1W1,
  writingL1W1,
  translationL1W1,
] as const;

// Alias used by the dashboard fallback (when no weekly assignment is saved).
export const weeklyTasks = allTasks;

// ── Recommended task pool ──────────────────────────────────────────────────
// Built from the active week plan + task metadata.
// The weekly-assignment page reads this to build the selection UI.

export const recommendedTaskPool = week1Plan.entries.map(entry => {
  const task = allTasks.find(t => t.id === entry.taskId);
  if (!task) throw new Error(`Week plan references unknown task ID: ${entry.taskId}`);
  return {
    id:               task.id,
    type:             task.type,
    title:            task.title,
    level:            task.level,
    estimatedMinutes: task.estimatedMinutes,
    recommended:      entry.recommended,
    reason:           entry.reason,
  };
});
