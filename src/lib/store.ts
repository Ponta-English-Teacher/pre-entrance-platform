/**
 * localStorage-based state store for the ELP prototype.
 * All functions guard against SSR by checking typeof window.
 * No function throws — they return sensible defaults on failure.
 */

// ── Storage keys ───────────────────────────────────────────────────────────

const K = {
  TASK_STATUS:      'elp-task-status',
  PORTFOLIO_SAVED:  'elp-portfolio-saved',
  PORTFOLIO:        'elp-portfolio',
  WEEKLY_ASSIGN:    'elp-weekly-assignment',
  CERTIFICATES:     'elp-certificates',
} as const;

// ── Types ──────────────────────────────────────────────────────────────────

export interface GlossaryItem {
  word: string;
  definition: string;
  example: string;
  sourceTask: string;
  savedDate: string;
}

export interface WritingSample {
  id: string;
  title: string;
  week: number;
  date: string;
  preview: string;
  fullText: string;
  level: number;
}

export interface SpeakingSample {
  id: string;
  title: string;
  week: number;
  date: string;
  script: string;
  reflection: string;
  level: number;
}

export interface Portfolio {
  vocabularyGlossary: GlossaryItem[];
  writingSamples: WritingSample[];
  speakingSamples: SpeakingSample[];
}

export interface WeeklyAssignment {
  week: number;
  taskIds: string[];
  generatedAt: string;
}

export interface Certificate {
  id: string;
  type: 'weekly' | 'level';
  title: string;
  week?: number;
  date: string;
  tasksCompleted?: number;
  level: number;
  description?: string;
}

// ── Internal helpers ───────────────────────────────────────────────────────

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Silently fail (private browsing, storage full, etc.)
  }
}

// ── Task status ────────────────────────────────────────────────────────────

export function getAllTaskStatuses(): Record<string, string> {
  return read<Record<string, string>>(K.TASK_STATUS, {});
}

export function getTaskStatus(taskId: string): string {
  return getAllTaskStatuses()[taskId] ?? 'not-started';
}

export function setTaskStatus(taskId: string, status: 'done' | 'in-progress' | 'not-started'): void {
  const all = getAllTaskStatuses();
  all[taskId] = status;
  write(K.TASK_STATUS, all);
}

// ── Portfolio save flags ───────────────────────────────────────────────────

export function isTaskSavedToPortfolio(taskId: string): boolean {
  return read<string[]>(K.PORTFOLIO_SAVED, []).includes(taskId);
}

export function markTaskSavedToPortfolio(taskId: string): void {
  const saved = read<string[]>(K.PORTFOLIO_SAVED, []);
  if (!saved.includes(taskId)) {
    saved.push(taskId);
    write(K.PORTFOLIO_SAVED, saved);
  }
}

// ── Portfolio content ──────────────────────────────────────────────────────

const EMPTY_PORTFOLIO: Portfolio = {
  vocabularyGlossary: [],
  writingSamples: [],
  speakingSamples: [],
};

export function getPortfolio(): Portfolio {
  return read<Portfolio>(K.PORTFOLIO, EMPTY_PORTFOLIO);
}

export function addVocabularyWords(
  words: Array<{ word: string; definition: string; example?: string }>,
  sourceTask: string,
): void {
  const portfolio = getPortfolio();
  const today = new Date().toISOString().split('T')[0];
  const existing = new Set(portfolio.vocabularyGlossary.map(w => w.word.toLowerCase()));
  let changed = false;

  for (const w of words) {
    if (!existing.has(w.word.toLowerCase())) {
      portfolio.vocabularyGlossary.push({
        word: w.word,
        definition: w.definition,
        example: w.example ?? '',
        sourceTask,
        savedDate: today,
      });
      existing.add(w.word.toLowerCase());
      changed = true;
    }
  }
  if (changed) write(K.PORTFOLIO, portfolio);
}

export function addWritingSample(params: {
  title: string;
  fullText: string;
  week: number;
  level: number;
}): void {
  const portfolio = getPortfolio();
  const today = new Date().toISOString().split('T')[0];
  const preview = params.fullText.trim().slice(0, 120) +
    (params.fullText.trim().length > 120 ? '...' : '');

  portfolio.writingSamples.push({
    id: `writing-${Date.now()}`,
    title: params.title,
    week: params.week,
    date: today,
    preview,
    fullText: params.fullText,
    level: params.level,
  });
  write(K.PORTFOLIO, portfolio);
}

export function addSpeakingSample(params: {
  title: string;
  script: string;
  reflection: string;
  week: number;
  level: number;
}): void {
  const portfolio = getPortfolio();
  const today = new Date().toISOString().split('T')[0];

  portfolio.speakingSamples.push({
    id: `speaking-${Date.now()}`,
    title: params.title,
    week: params.week,
    date: today,
    script: params.script,
    reflection: params.reflection,
    level: params.level,
  });
  write(K.PORTFOLIO, portfolio);
}

export function getPortfolioItemCount(): number {
  const p = getPortfolio();
  return p.vocabularyGlossary.length + p.writingSamples.length + p.speakingSamples.length;
}

// ── Weekly assignment ──────────────────────────────────────────────────────

export function getWeeklyAssignment(): WeeklyAssignment | null {
  return read<WeeklyAssignment | null>(K.WEEKLY_ASSIGN, null);
}

export function saveWeeklyAssignment(week: number, taskIds: string[]): void {
  write(K.WEEKLY_ASSIGN, { week, taskIds, generatedAt: new Date().toISOString() });
}

// ── Certificates ───────────────────────────────────────────────────────────

export function getCertificates(): Certificate[] {
  return read<Certificate[]>(K.CERTIFICATES, []);
}

export function addCertificate(cert: Certificate): void {
  const all = getCertificates();
  if (!all.find(c => c.id === cert.id)) {
    all.push(cert);
    write(K.CERTIFICATES, all);
  }
}

/**
 * Issues a weekly certificate if every task in taskIds is marked "done"
 * and no certificate for this week has been issued yet.
 * Returns the new certificate if one was issued, null otherwise.
 */
export function checkAndIssueWeeklyCertificate(
  week: number,
  taskIds: string[],
  level: number,
): Certificate | null {
  if (taskIds.length === 0) return null;

  const statuses = getAllTaskStatuses();
  const allDone = taskIds.every(id => statuses[id] === 'done');
  if (!allDone) return null;

  const certId = `cert-weekly-${week}`;
  if (getCertificates().find(c => c.id === certId)) return null; // already issued

  const cert: Certificate = {
    id: certId,
    type: 'weekly',
    title: `Week ${week} Assignment Complete`,
    week,
    date: new Date().toISOString().split('T')[0],
    tasksCompleted: taskIds.length,
    level,
  };
  addCertificate(cert);
  return cert;
}
