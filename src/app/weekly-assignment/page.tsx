'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Clock, CheckCircle, Info, ArrowRight, Star } from 'lucide-react';
import AppShell from '@/components/AppShell';
import PageHeader from '@/components/PageHeader';
import LevelBadge from '@/components/LevelBadge';
import { recommendedTaskPool, currentStudent } from '@/data/mockData';
import { getWeeklyAssignment, saveWeeklyAssignment } from '@/lib/store';

const typeColors: Record<string, string> = {
  Grammar:              'bg-purple-100 text-purple-700',
  Vocabulary:           'bg-blue-100 text-blue-700',
  Dictation:            'bg-cyan-100 text-cyan-700',
  'Intensive Reading':  'bg-green-100 text-green-700',
  'Radio Show Recording': 'bg-rose-100 text-rose-700',
  'Guided Writing':     'bg-amber-100 text-amber-700',
  'Translation Studio': 'bg-orange-100 text-orange-700',
};

export default function WeeklyAssignmentPage() {
  // Default: pre-select all recommended tasks
  const defaultSelected = new Set(recommendedTaskPool.filter(t => t.recommended).map(t => t.id));

  const [selected,  setSelected]  = useState<Set<string>>(defaultSelected);
  const [generated, setGenerated] = useState(false);

  // On mount, restore previous assignment selection if one exists
  useEffect(() => {
    const saved = getWeeklyAssignment();
    if (saved && saved.week === currentStudent.currentWeek && saved.taskIds.length > 0) {
      setSelected(new Set(saved.taskIds));
    }
  }, []);

  const toggleTask = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  const totalMinutes = recommendedTaskPool
    .filter(t => selected.has(t.id))
    .reduce((sum, t) => sum + t.estimatedMinutes, 0);

  const totalHours       = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;
  const timeLabel        = totalHours > 0 ? `${totalHours}h ${remainingMinutes}min` : `${totalMinutes} min`;

  const handleGenerate = () => {
    if (selected.size === 0) return;
    saveWeeklyAssignment(currentStudent.currentWeek, Array.from(selected));
    setGenerated(true);
  };

  return (
    <AppShell>
      <PageHeader
        title={`Build Your Week ${currentStudent.currentWeek} Assignment`}
        subtitle="Select tasks to create your personalised weekly assignment."
      />

      {!generated ? (
        <>
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-6 flex items-start gap-3">
            <Info className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-indigo-800 mb-0.5">How this works</p>
              <p className="text-sm text-indigo-700">
                The system recommends tasks based on your diagnosis results. Recommended tasks are pre-selected.
                You can add or remove tasks to customise your week. At least one task of each type is recommended.
              </p>
            </div>
          </div>

          <div className="space-y-3 mb-8">
            {/* Recommended */}
            <div className="mb-2">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1 mb-3">Recommended Tasks</h3>
              <div className="space-y-2">
                {recommendedTaskPool.filter(t => t.recommended).map((task) => {
                  const isSelected = selected.has(task.id);
                  const typeColor  = typeColors[task.type] || 'bg-slate-100 text-slate-700';
                  return (
                    <div
                      key={task.id}
                      onClick={() => toggleTask(task.id)}
                      className={`relative cursor-pointer rounded-xl border p-4 transition-all select-none ${
                        isSelected ? 'border-indigo-300 bg-indigo-50/60 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border-2 transition-colors ${
                          isSelected ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <CheckCircle className="w-4 h-4 text-white fill-white" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeColor}`}>{task.type}</span>
                            <LevelBadge level={task.level} size="sm" />
                            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                              <Star className="w-3 h-3" />
                              Recommended
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-slate-900">{task.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{task.reason}</p>
                        </div>
                        <div className="flex items-center gap-1 text-slate-400 flex-shrink-0">
                          <Clock className="w-3.5 h-3.5" />
                          <span className="text-xs">{task.estimatedMinutes} min</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Optional */}
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1 mb-3 mt-6">Optional Tasks</h3>
              <div className="space-y-2">
                {recommendedTaskPool.filter(t => !t.recommended).map((task) => {
                  const isSelected = selected.has(task.id);
                  const typeColor  = typeColors[task.type] || 'bg-slate-100 text-slate-700';
                  return (
                    <div
                      key={task.id}
                      onClick={() => toggleTask(task.id)}
                      className={`cursor-pointer rounded-xl border p-4 transition-all select-none ${
                        isSelected ? 'border-emerald-300 bg-emerald-50/50 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border-2 transition-colors ${
                          isSelected ? 'bg-emerald-600 border-emerald-600' : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <CheckCircle className="w-4 h-4 text-white fill-white" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeColor}`}>{task.type}</span>
                            <LevelBadge level={task.level} size="sm" />
                          </div>
                          <p className="text-sm font-semibold text-slate-900">{task.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{task.reason}</p>
                        </div>
                        <div className="flex items-center gap-1 text-slate-400 flex-shrink-0">
                          <Clock className="w-3.5 h-3.5" />
                          <span className="text-xs">{task.estimatedMinutes} min</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky footer */}
          <div className="sticky bottom-0 bg-white border-t border-slate-200 -mx-8 px-8 py-4 flex items-center justify-between shadow-lg">
            <div className="text-sm text-slate-600">
              <span className="font-bold text-slate-900">{selected.size}</span> tasks selected
              {' '}&mdash;{' '}
              <span className="font-bold text-slate-900">{timeLabel}</span> total
            </div>
            <button
              onClick={handleGenerate}
              disabled={selected.size === 0}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg text-sm transition-colors shadow-sm"
            >
              Generate My Assignment
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </>
      ) : (
        <div className="max-w-lg mx-auto mt-8 text-center">
          <div className="bg-white rounded-2xl border border-emerald-200 shadow-sm p-10">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-9 h-9 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Your Week {currentStudent.currentWeek} Assignment is ready.
            </h2>
            <p className="text-slate-500 mb-2">
              {selected.size} tasks · {timeLabel} estimated
            </p>
            <p className="text-sm text-slate-500 mb-8">
              Head to your Dashboard to begin. Your progress will be tracked as you complete each task.
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors shadow-sm"
              >
                Go to Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => setGenerated(false)}
                className="w-full py-3 px-6 bg-white hover:bg-slate-50 text-slate-700 font-medium rounded-lg border border-slate-200 transition-colors"
              >
                Adjust My Selection
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
