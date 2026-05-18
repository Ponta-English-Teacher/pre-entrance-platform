'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ChevronRight, Clock, CheckCircle, Bookmark, ArrowLeft,
  Play, Mic, Volume2, Sparkles, FileText, Save,
} from 'lucide-react';
import AppShell from '@/components/AppShell';
import LevelBadge from '@/components/LevelBadge';
import { allTasks, currentStudent } from '@/data/mockData';
import {
  getTaskStatus,
  setTaskStatus,
  isTaskSavedToPortfolio,
  markTaskSavedToPortfolio,
  addVocabularyWords,
  addWritingSample,
  addSpeakingSample,
} from '@/lib/store';

const typeColors: Record<string, string> = {
  Grammar:              'bg-purple-100 text-purple-700',
  Vocabulary:           'bg-blue-100 text-blue-700',
  Dictation:            'bg-cyan-100 text-cyan-700',
  'Intensive Reading':  'bg-green-100 text-green-700',
  'Radio Show Recording': 'bg-rose-100 text-rose-700',
  'Guided Writing':     'bg-amber-100 text-amber-700',
  'Translation Studio': 'bg-orange-100 text-orange-700',
};

// ── Grammar ────────────────────────────────────────────────────────────────

function GrammarTask({ task, taskId }: { task: Record<string, unknown>; taskId: string }) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [markedDone, setMarkedDone] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setMarkedDone(getTaskStatus(taskId) === 'done');
    setSaved(isTaskSavedToPortfolio(taskId));
  }, [taskId]);

  const handleMarkDone = () => {
    setTaskStatus(taskId, 'done');
    setMarkedDone(true);
  };

  const handleSave = () => {
    const keyVocabulary = task.keyVocabulary as string[];
    const taskTitle = task.title as string;
    addVocabularyWords(
      keyVocabulary.map(w => ({ word: w, definition: 'Grammar term — see task notes', example: '' })),
      taskTitle,
    );
    markTaskSavedToPortfolio(taskId);
    setSaved(true);
  };

  const questions = task.questions as Array<{ q: string; options: string[]; answer: string }>;
  const instructions = task.instructions as string[];
  const keyVocabulary = task.keyVocabulary as string[];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-4">Instructions</h3>
        <ol className="space-y-2">
          {instructions.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <span className="text-sm text-slate-700">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-4">Practice Questions</h3>
        <div className="space-y-5">
          {questions.map((q, qi) => (
            <div key={qi} className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm font-medium text-slate-800 mb-3">{qi + 1}. {q.q}</p>
              <div className="flex flex-wrap gap-2">
                {q.options.map((opt) => {
                  const isSelected = selectedAnswers[qi] === opt;
                  const isCorrect  = opt === q.answer;
                  const showResult = selectedAnswers[qi] !== undefined;
                  return (
                    <button
                      key={opt}
                      onClick={() => setSelectedAnswers(prev => ({ ...prev, [qi]: opt }))}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        showResult && isSelected && isCorrect  ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                        : showResult && isSelected && !isCorrect ? 'bg-rose-100 border-rose-400 text-rose-800'
                        : showResult && isCorrect              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : isSelected                           ? 'bg-indigo-100 border-indigo-400 text-indigo-800'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-3">Key Vocabulary</h3>
        <div className="flex flex-wrap gap-2">
          {keyVocabulary.map((word) => (
            <span key={word} className="px-3 py-1.5 bg-purple-50 text-purple-800 rounded-lg text-sm font-medium border border-purple-100">
              {word}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleMarkDone}
          disabled={markedDone}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            markedDone ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          {markedDone ? 'Marked as Done' : 'Mark as Done'}
        </button>
        <button
          onClick={handleSave}
          disabled={saved}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
            saved ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          {saved ? 'Saved to Portfolio' : 'Save to Portfolio'}
        </button>
      </div>
    </div>
  );
}

// ── Vocabulary ─────────────────────────────────────────────────────────────

function VocabularyTask({ task, taskId }: { task: Record<string, unknown>; taskId: string }) {
  const [markedDone, setMarkedDone] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setMarkedDone(getTaskStatus(taskId) === 'done');
    setSaved(isTaskSavedToPortfolio(taskId));
  }, [taskId]);

  const handleMarkDone = () => {
    setTaskStatus(taskId, 'done');
    setMarkedDone(true);
  };

  const handleSave = () => {
    const words = task.words as Array<{ word: string; pos: string; definition: string; example: string }>;
    const taskTitle = task.title as string;
    addVocabularyWords(
      words.map(w => ({ word: w.word, definition: w.definition, example: w.example })),
      taskTitle,
    );
    markTaskSavedToPortfolio(taskId);
    setSaved(true);
  };

  const instructions  = task.instructions  as string[];
  const words         = task.words         as Array<{ word: string; pos: string; definition: string; example: string }>;
  const keyVocabulary = task.keyVocabulary as string[];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-4">Instructions</h3>
        <ol className="space-y-2">
          {instructions.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <span className="text-sm text-slate-700">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">Target Words</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider w-32">Word</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider w-24">POS</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Definition</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {words.map((row) => (
                <tr key={row.word} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900">{row.word}</td>
                  <td className="px-4 py-4 text-slate-500 italic">{row.pos}</td>
                  <td className="px-4 py-4 text-slate-700">{row.definition}</td>
                  <td className="px-4 py-4 text-slate-600 italic">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-3">All Target Words</h3>
        <div className="flex flex-wrap gap-2">
          {keyVocabulary.map((word) => (
            <span key={word} className="px-3 py-1.5 bg-blue-50 text-blue-800 rounded-lg text-sm font-medium border border-blue-100">
              {word}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleMarkDone}
          disabled={markedDone}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            markedDone ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          {markedDone ? 'Marked as Done' : 'Mark as Done'}
        </button>
        <button
          onClick={handleSave}
          disabled={saved}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
            saved ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          {saved ? 'Saved to Portfolio' : 'Save to Portfolio'}
        </button>
      </div>
    </div>
  );
}

// ── Dictation ──────────────────────────────────────────────────────────────

function DictationTask({ task, taskId }: { task: Record<string, unknown>; taskId: string }) {
  const [transcriptions, setTranscriptions] = useState<Record<number, string>>({});
  const [revealed,       setRevealed]       = useState<Record<number, boolean>>({});
  const [markedDone,     setMarkedDone]     = useState(false);
  const [playing,        setPlaying]        = useState<number | null>(null);

  useEffect(() => {
    setMarkedDone(getTaskStatus(taskId) === 'done');
  }, [taskId]);

  const handleMarkDone = () => {
    setTaskStatus(taskId, 'done');
    setMarkedDone(true);
  };

  const handlePlay = (i: number) => {
    setPlaying(i);
    setTimeout(() => setPlaying(null), 2000);
  };

  const handleCheck = (i: number) => {
    setRevealed(prev => ({ ...prev, [i]: true }));
  };

  const instructions = task.instructions as string[];
  const items        = task.items        as string[];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-4">Instructions</h3>
        <ol className="space-y-2">
          {instructions.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-100 text-cyan-700 text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <span className="text-sm text-slate-700">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-5">Dictation Exercises</h3>
        <div className="space-y-5">
          {items.map((sentence, i) => (
            <div key={i} className="border border-slate-200 rounded-lg overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-50 to-slate-50 p-4 flex items-center gap-4">
                <button
                  onClick={() => handlePlay(i)}
                  className={`flex items-center gap-2.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    playing === i ? 'bg-cyan-600 text-white' : 'bg-white text-cyan-700 border border-cyan-200 hover:bg-cyan-50'
                  }`}
                >
                  {playing === i ? <Volume2 className="w-4 h-4 animate-pulse" /> : <Play className="w-4 h-4" />}
                  {playing === i ? 'Playing...' : 'Play Audio'}
                </button>
                <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className={`h-full bg-cyan-400 rounded-full transition-all duration-[2000ms] ${playing === i ? 'w-full' : 'w-0'}`} />
                </div>
                <span className="text-xs text-slate-400 font-mono">Sentence {i + 1}</span>
              </div>
              <div className="p-4">
                <label className="block text-xs text-slate-500 font-medium mb-2">Write what you hear:</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type the sentence here..."
                    value={transcriptions[i] || ''}
                    onChange={(e) => setTranscriptions(prev => ({ ...prev, [i]: e.target.value }))}
                    className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                  />
                  <button
                    onClick={() => handleCheck(i)}
                    disabled={revealed[i]}
                    className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors flex-shrink-0 ${
                      revealed[i]
                        ? 'bg-slate-100 text-slate-400 border border-slate-200'
                        : 'bg-cyan-600 hover:bg-cyan-700 text-white'
                    }`}
                  >
                    Check
                  </button>
                </div>
                {revealed[i] && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-xs font-bold text-emerald-700 mb-1">Correct sentence:</p>
                    <p className="text-sm text-emerald-900">{sentence}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleMarkDone}
          disabled={markedDone}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            markedDone ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          {markedDone ? 'Marked as Done' : 'Mark as Done'}
        </button>
      </div>
    </div>
  );
}

// ── Intensive Reading ──────────────────────────────────────────────────────

function ReadingTask({ task, taskId }: { task: Record<string, unknown>; taskId: string }) {
  const [markedDone,       setMarkedDone]       = useState(false);
  const [saved,            setSaved]            = useState(false);
  const [selectedAnswers,  setSelectedAnswers]  = useState<Record<number, string>>({});

  useEffect(() => {
    setMarkedDone(getTaskStatus(taskId) === 'done');
    setSaved(isTaskSavedToPortfolio(taskId));
  }, [taskId]);

  const handleMarkDone = () => {
    setTaskStatus(taskId, 'done');
    setMarkedDone(true);
  };

  const handleSave = () => {
    const vocabSupport = task.vocabularySupport as Array<{ word: string; definition: string }>;
    const taskTitle    = task.title as string;
    addVocabularyWords(
      vocabSupport.map(v => ({ word: v.word, definition: v.definition })),
      taskTitle,
    );
    markTaskSavedToPortfolio(taskId);
    setSaved(true);
  };

  const passage                = task.passage                as string;
  const difficultSentence      = task.difficultSentence      as string;
  const vocabularySupport      = task.vocabularySupport      as Array<{ word: string; definition: string }>;
  const comprehensionQuestions = (task.comprehensionQuestions ?? []) as Array<{ q: string; options: string[]; answer: string }>;
  const keyVocabulary          = task.keyVocabulary          as string[];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-5">Reading Passage</h3>
        <div className="prose prose-sm max-w-none">
          {passage.split('\n\n').map((para, i) => {
            const highlighted = para.includes(difficultSentence)
              ? para.replace(difficultSentence, `<mark>${difficultSentence}</mark>`)
              : para;
            return (
              <p
                key={i}
                className="text-slate-700 leading-relaxed mb-4 text-base"
                dangerouslySetInnerHTML={{ __html: highlighted }}
              />
            );
          })}
        </div>

        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-2">Highlighted Sentence</p>
          <p className="text-sm text-amber-900 italic">&ldquo;{difficultSentence}&rdquo;</p>
          <button className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-amber-100 hover:bg-amber-200 text-amber-800 text-sm font-semibold rounded-lg border border-amber-200 transition-colors cursor-default">
            <Sparkles className="w-4 h-4" />
            Ask AI about this sentence ✦
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">Vocabulary Support</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider w-40">Word</th>
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Definition</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {vocabularySupport.map((item) => (
              <tr key={item.word} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-bold text-slate-900">{item.word}</td>
                <td className="px-4 py-4 text-slate-700">{item.definition}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {comprehensionQuestions.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-base font-bold text-slate-900 mb-4">Comprehension Questions</h3>
          <div className="space-y-5">
            {comprehensionQuestions.map((q, qi) => (
              <div key={qi} className="p-4 bg-slate-50 rounded-lg">
                <p className="text-sm font-medium text-slate-800 mb-3">{qi + 1}. {q.q}</p>
                <div className="flex flex-col gap-2">
                  {q.options.map((opt) => {
                    const isSelected  = selectedAnswers[qi] === opt;
                    const isCorrect   = opt === q.answer;
                    const showResult  = selectedAnswers[qi] !== undefined;
                    return (
                      <button
                        key={opt}
                        onClick={() => setSelectedAnswers(prev => ({ ...prev, [qi]: opt }))}
                        className={`px-4 py-2.5 rounded-lg text-sm font-medium border text-left transition-all ${
                          showResult && isSelected && isCorrect   ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                          : showResult && isSelected && !isCorrect ? 'bg-rose-100 border-rose-400 text-rose-800'
                          : showResult && isCorrect                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : isSelected                             ? 'bg-indigo-100 border-indigo-400 text-indigo-800'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-3">Key Vocabulary to Save</h3>
        <div className="flex flex-wrap gap-2">
          {keyVocabulary.map((word) => (
            <span key={word} className="px-3 py-1.5 bg-green-50 text-green-800 rounded-lg text-sm font-medium border border-green-100">
              {word}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleMarkDone}
          disabled={markedDone}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            markedDone ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          {markedDone ? 'Marked as Done' : 'Mark as Done'}
        </button>
        <button
          onClick={handleSave}
          disabled={saved}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
            saved ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          {saved ? 'Saved to Portfolio' : 'Save to Portfolio'}
        </button>
      </div>
    </div>
  );
}

// ── Radio Show Recording ───────────────────────────────────────────────────

function RadioTask({ task, taskId }: { task: Record<string, unknown>; taskId: string }) {
  const [script,     setScript]     = useState('');
  const [reflection, setReflection] = useState('');
  const [recording,  setRecording]  = useState(false);
  const [saved,      setSaved]      = useState(false);

  useEffect(() => {
    setSaved(isTaskSavedToPortfolio(taskId));
  }, [taskId]);

  const handleSave = () => {
    const title       = task.weeklyTopic as string;
    const level       = task.level as number ?? currentStudent.recommendedLevel;
    addSpeakingSample({
      title:      `Week ${currentStudent.currentWeek} Radio Show: ${title}`,
      script,
      reflection,
      week:       currentStudent.currentWeek,
      level,
    });
    setTaskStatus(taskId, 'done');
    markTaskSavedToPortfolio(taskId);
    setSaved(true);
  };

  const weeklyTopic        = task.weeklyTopic        as string;
  const suggestedVocabulary = task.suggestedVocabulary as string[];
  const scriptPrompts      = task.scriptPrompts      as string[];
  const reflectionPrompts  = task.reflectionPrompts  as string[];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl border border-rose-200 p-6">
        <p className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-2">This Week&apos;s Topic</p>
        <h3 className="text-2xl font-bold text-rose-900">{weeklyTopic}</h3>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-3">Suggested Vocabulary</h3>
        <p className="text-xs text-slate-500 mb-3">Try to use these words naturally in your recording.</p>
        <div className="flex flex-wrap gap-2">
          {suggestedVocabulary.map((word) => (
            <span key={word} className="px-3 py-1.5 bg-rose-50 text-rose-800 rounded-full text-sm font-medium border border-rose-100">
              {word}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-3">Script</h3>
        <div className="mb-4 space-y-1.5">
          {scriptPrompts.map((prompt, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-slate-600">
              <span className="text-rose-500 font-bold flex-shrink-0 mt-0.5">{i + 1}.</span>
              <span>{prompt}</span>
            </div>
          ))}
        </div>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-rose-50 border-r border-rose-100 rounded-l-lg flex flex-col items-center pt-3 gap-5">
            {[1, 2, 3, 4, 5].map(n => (
              <span key={n} className="text-xs text-rose-300 font-mono">{n}</span>
            ))}
          </div>
          <textarea
            value={script}
            onChange={(e) => setScript(e.target.value)}
            placeholder="Write your script here..."
            rows={8}
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent resize-none font-mono"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-4">Recording</h3>
        <div className="flex flex-col items-center py-6">
          <button
            onClick={() => setRecording(!recording)}
            className={`w-24 h-24 rounded-full flex items-center justify-center text-white shadow-lg transition-all mb-4 ${
              recording ? 'bg-rose-600 scale-110 shadow-rose-300' : 'bg-rose-500 hover:bg-rose-600 hover:scale-105'
            }`}
          >
            <Mic className={`w-10 h-10 ${recording ? 'animate-pulse' : ''}`} />
          </button>
          <p className="text-sm font-semibold text-slate-700">
            {recording ? 'Recording... Click to stop' : 'Click to Start Recording'}
          </p>
          {recording && <p className="text-xs text-rose-500 mt-1 animate-pulse">● REC 0:12</p>}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-3">Reflection</h3>
        <div className="mb-3 space-y-1.5">
          {reflectionPrompts.map((p, i) => (
            <p key={i} className="text-sm text-slate-500">• {p}</p>
          ))}
        </div>
        <textarea
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="Write your reflection here..."
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent resize-none"
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleSave}
          disabled={saved}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            saved ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-rose-600 hover:bg-rose-700 text-white'
          }`}
        >
          <Save className="w-4 h-4" />
          {saved ? 'Recording Saved to Portfolio' : 'Save Recording to Portfolio'}
        </button>
      </div>
    </div>
  );
}

// ── Guided Writing ─────────────────────────────────────────────────────────

function WritingTask({ task, taskId }: { task: Record<string, unknown>; taskId: string }) {
  const [text,       setText]       = useState('');
  const [markedDone, setMarkedDone] = useState(false);
  const [saved,      setSaved]      = useState(false);

  useEffect(() => {
    setMarkedDone(getTaskStatus(taskId) === 'done');
    setSaved(isTaskSavedToPortfolio(taskId));
  }, [taskId]);

  const handleMarkDone = () => {
    setTaskStatus(taskId, 'done');
    setMarkedDone(true);
  };

  const handleSave = () => {
    if (!text.trim()) return;
    const taskTitle = task.title as string;
    const level     = task.level as number ?? currentStudent.recommendedLevel;
    addWritingSample({
      title:    taskTitle,
      fullText: text.trim(),
      week:     currentStudent.currentWeek,
      level,
    });
    markTaskSavedToPortfolio(taskId);
    setSaved(true);
  };

  const writingPrompt   = task.writingPrompt   as string;
  const modelSentences  = task.modelSentences  as string[];
  const keyVocabulary   = task.keyVocabulary   as string[];
  const targetWordCount = (task.targetWordCount as number) ?? 80;
  const wordCount       = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
        <p className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-2">Writing Prompt</p>
        <p className="text-base text-amber-900 font-medium leading-relaxed">{writingPrompt}</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-4">Model Sentences</h3>
        <div className="space-y-3">
          {modelSentences.map((sentence, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
              <span className="flex-shrink-0 text-amber-500 font-bold text-sm mt-0.5">&ldquo;</span>
              <p className="text-sm text-slate-700 italic">{sentence}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-3">These are examples. Write your own sentences inspired by these patterns.</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-sm font-bold text-slate-900 mb-2">Vocabulary to Use</h3>
        <div className="flex flex-wrap gap-2">
          {keyVocabulary.map((word) => (
            <span key={word} className="px-3 py-1 bg-amber-50 text-amber-800 rounded-full text-sm font-medium border border-amber-100">
              {word}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-base font-bold text-slate-900">Your Writing</h3>
          <span className={`text-sm font-medium ${wordCount >= targetWordCount ? 'text-emerald-600' : 'text-slate-400'}`}>
            {wordCount} words {wordCount >= targetWordCount && '✓'}
          </span>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Start writing your paragraph here. Aim for at least ${targetWordCount} words.`}
          rows={10}
          className="w-full px-4 py-3 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent resize-none"
        />
        <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber-400 rounded-full transition-all duration-300"
            style={{ width: `${Math.min(100, (wordCount / targetWordCount) * 100)}%` }}
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">Target: {targetWordCount} words minimum</p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleMarkDone}
          disabled={markedDone}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            markedDone ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          {markedDone ? 'Marked as Done' : 'Mark as Done'}
        </button>
        <button
          onClick={handleSave}
          disabled={saved || !text.trim()}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
            saved ? 'bg-slate-100 text-slate-600 border-slate-200'
            : !text.trim() ? 'bg-white text-slate-400 border-slate-200 cursor-not-allowed'
            : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          {saved ? 'Saved to Portfolio' : 'Save to Portfolio'}
        </button>
      </div>
    </div>
  );
}

// ── Translation Studio ─────────────────────────────────────────────────────

function TranslationTask({ task, taskId }: { task: Record<string, unknown>; taskId: string }) {
  const [translations, setTranslations] = useState<Record<number, string>>({});
  const [markedDone,   setMarkedDone]   = useState(false);

  useEffect(() => {
    setMarkedDone(getTaskStatus(taskId) === 'done');
  }, [taskId]);

  const handleMarkDone = () => {
    setTaskStatus(taskId, 'done');
    setMarkedDone(true);
  };

  const phrases       = task.phrases       as Array<{ english: string; japanese: string }>;
  const keyVocabulary = task.keyVocabulary as string[];

  return (
    <div className="space-y-6">
      <div className="bg-orange-50 border border-orange-200 rounded-xl p-5">
        <p className="text-sm text-orange-800">
          <span className="font-bold">Task:</span> Translate each English phrase into Japanese. Focus on natural, nuanced translations — not word-for-word.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-5">Phrase Translation</h3>
        <div className="space-y-4">
          {phrases.map((pair, i) => (
            <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-slate-50 px-5 py-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">English</p>
                <p className="text-base text-slate-900 font-medium">{pair.english}</p>
              </div>
              <div className="px-5 py-4">
                <p className="text-xs font-bold text-orange-500 uppercase tracking-wider mb-2">Your Japanese Translation</p>
                <input
                  type="text"
                  placeholder="日本語で入力してください..."
                  value={translations[i] || ''}
                  onChange={(e) => setTranslations(prev => ({ ...prev, [i]: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-sm font-bold text-slate-900 mb-2">Key Vocabulary</h3>
        <div className="flex flex-wrap gap-2">
          {keyVocabulary.map((word) => (
            <span key={word} className="px-3 py-1 bg-orange-50 text-orange-800 rounded-full text-sm font-medium border border-orange-100">
              {word}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleMarkDone}
          disabled={markedDone}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            markedDone ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          {markedDone ? 'Marked as Done' : 'Mark as Done'}
        </button>
      </div>
    </div>
  );
}

// ── Page shell ─────────────────────────────────────────────────────────────

export default function TaskPage() {
  const params = useParams();
  const taskId = params.id as string;
  const task   = allTasks.find(t => t.id === taskId);

  if (!task) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-96 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-slate-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Task not found</h2>
          <p className="text-slate-500 mb-6">The task you&apos;re looking for doesn&apos;t exist or has been removed.</p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </AppShell>
    );
  }

  const typeColor = typeColors[task.type] || 'bg-slate-100 text-slate-700';
  const taskRecord = task as unknown as Record<string, unknown>;

  return (
    <AppShell>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-400 mb-6">
        <Link href="/dashboard" className="hover:text-slate-600 transition-colors">Dashboard</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/dashboard" className="hover:text-slate-600 transition-colors">My Assignment</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-700 font-medium truncate">{task.title}</span>
      </nav>

      {/* Task header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${typeColor}`}>
              {task.type}
            </span>
            <LevelBadge level={task.level} />
            <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
              {task.unit}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400 flex-shrink-0">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{task.estimatedMinutes} min</span>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">{task.title}</h1>
        <p className="text-slate-500 text-sm leading-relaxed">{task.description}</p>
      </div>

      {/* Task content — dispatch by type */}
      {task.type === 'Grammar'              && <GrammarTask     task={taskRecord} taskId={taskId} />}
      {task.type === 'Vocabulary'           && <VocabularyTask  task={taskRecord} taskId={taskId} />}
      {task.type === 'Dictation'            && <DictationTask   task={taskRecord} taskId={taskId} />}
      {task.type === 'Intensive Reading'    && <ReadingTask      task={taskRecord} taskId={taskId} />}
      {task.type === 'Radio Show Recording' && <RadioTask        task={taskRecord} taskId={taskId} />}
      {task.type === 'Guided Writing'       && <WritingTask      task={taskRecord} taskId={taskId} />}
      {task.type === 'Translation Studio'   && <TranslationTask  task={taskRecord} taskId={taskId} />}

      {/* Back link */}
      <div className="mt-8 pt-6 border-t border-slate-200">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>
    </AppShell>
  );
}
