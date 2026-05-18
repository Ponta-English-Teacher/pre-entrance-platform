'use client';

import { CheckCircle, BookOpen, Headphones, PenTool } from 'lucide-react';
import AppShell from '@/components/AppShell';
import PageHeader from '@/components/PageHeader';
import ProgressBar from '@/components/ProgressBar';
import LevelBadge from '@/components/LevelBadge';
import { diagnosisResults, currentStudent } from '@/data/mockData';

const DiagnosisCard = ({
  title,
  icon: Icon,
  score,
  level,
  totalQuestions,
  correct,
  color,
  description,
}: {
  title: string;
  icon: typeof BookOpen;
  score: number;
  level: number;
  totalQuestions: number;
  correct: number;
  color: string;
  description: string;
}) => {
  const colorMap: Record<string, { bg: string; icon: string; border: string }> = {
    purple: { bg: 'bg-purple-50', icon: 'text-purple-600', border: 'border-purple-100' },
    blue: { bg: 'bg-blue-50', icon: 'text-blue-600', border: 'border-blue-100' },
    cyan: { bg: 'bg-cyan-50', icon: 'text-cyan-600', border: 'border-cyan-100' },
    emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600', border: 'border-emerald-100' },
  };
  const c = colorMap[color] || colorMap.blue;
  const barColors: Record<number, string> = { 1: 'blue', 2: 'emerald', 3: 'amber', 4: 'orange' };

  return (
    <div className={`bg-white rounded-2xl border ${c.border} shadow-sm p-6`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${c.bg}`}>
            <Icon className={`w-5 h-5 ${c.icon}`} />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">{title}</h3>
            <p className="text-xs text-slate-500">{totalQuestions} questions</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle className="w-3 h-3" />
            Completed
          </span>
          <LevelBadge level={level} size="sm" />
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-3xl font-bold text-slate-900">{score}%</span>
          <span className="text-sm text-slate-500">{correct} / {totalQuestions} correct</span>
        </div>
        <ProgressBar value={score} color={barColors[level] as 'blue' | 'emerald' | 'amber'} size="md" />
      </div>

      <p className="text-xs text-slate-500">{description}</p>
    </div>
  );
};

export default function DiagnosisPage() {
  return (
    <AppShell>
      <PageHeader
        title="Diagnosis Results"
        subtitle="Completed on 28 November 2025"
        badge={{ text: 'All Complete', color: 'emerald' }}
      />

      {/* Three diagnosis cards */}
      <div className="grid grid-cols-3 gap-5 mb-8">
        <DiagnosisCard
          title="Grammar Diagnosis"
          icon={BookOpen}
          score={diagnosisResults.grammar.score}
          level={diagnosisResults.grammar.level}
          totalQuestions={diagnosisResults.grammar.totalQuestions}
          correct={diagnosisResults.grammar.correct}
          color="purple"
          description="Assessed knowledge of tense, articles, prepositions, and sentence structure."
        />
        <DiagnosisCard
          title="Vocabulary Diagnosis"
          icon={PenTool}
          score={diagnosisResults.vocabulary.score}
          level={diagnosisResults.vocabulary.level}
          totalQuestions={diagnosisResults.vocabulary.totalQuestions}
          correct={diagnosisResults.vocabulary.correct}
          color="blue"
          description="Assessed academic and general vocabulary across multiple word families."
        />
        <DiagnosisCard
          title="Dictation Diagnosis"
          icon={Headphones}
          score={diagnosisResults.listening.score}
          level={diagnosisResults.listening.level}
          totalQuestions={diagnosisResults.listening.totalQuestions}
          correct={diagnosisResults.listening.correct}
          color="cyan"
          description="Assessed listening accuracy using natural speech at various speeds."
        />
      </div>

      {/* Results summary */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Diagnosis Summary</h2>

        <div className="grid grid-cols-2 gap-8">
          {/* Skill Profile */}
          <div>
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">Skill Profile</h3>
            <div className="space-y-5">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">Grammar</span>
                  <LevelBadge level={currentStudent.skillProfile.grammar} size="sm" />
                </div>
                <ProgressBar value={(currentStudent.skillProfile.grammar / 5) * 100} color="emerald" size="md" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">Vocabulary</span>
                  <LevelBadge level={currentStudent.skillProfile.vocabulary} size="sm" />
                </div>
                <ProgressBar value={(currentStudent.skillProfile.vocabulary / 5) * 100} color="amber" size="md" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">Listening</span>
                  <LevelBadge level={currentStudent.skillProfile.listening} size="sm" />
                </div>
                <ProgressBar value={(currentStudent.skillProfile.listening / 5) * 100} color="blue" size="md" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">Writing</span>
                  <LevelBadge level={currentStudent.skillProfile.writing} size="sm" />
                </div>
                <ProgressBar value={(currentStudent.skillProfile.writing / 5) * 100} color="emerald" size="md" />
              </div>
            </div>
          </div>

          {/* Recommendation */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Recommendation</h3>

            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5">
              <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">Recommended Starting Level</p>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl font-bold text-indigo-800">Level 2</span>
                <div className="h-10 w-px bg-indigo-200" />
                <p className="text-sm text-indigo-700 leading-relaxed">
                  Based on your overall performance across all three diagnosis areas.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Advisor Note</p>
              <p className="text-sm text-slate-700 leading-relaxed">{diagnosisResults.notes}</p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-xs text-amber-800 font-medium">
                <span className="font-bold">Note:</span> Your tasks are assigned based on your skill profile — some tasks may be at Level 1, 2, or 3 depending on the area.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
