'use client';

import { Users, Activity, BarChart2, AlertTriangle, ArrowUpDown, CheckCircle } from 'lucide-react';
import AppShell from '@/components/AppShell';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import ProgressBar from '@/components/ProgressBar';
import LevelBadge from '@/components/LevelBadge';
import { classStudents } from '@/data/mockData';

function formatLastActive(dateStr: string) {
  const date = new Date(dateStr);
  const today = new Date('2025-12-24');
  const diffMs = today.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays}d ago`;
}

export default function TeacherPage() {
  const activeStudents = classStudents.filter(s => {
    const date = new Date(s.lastActive);
    const today = new Date('2025-12-24');
    const diff = (today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  }).length;

  const avgCompletion = Math.round(
    classStudents.reduce((sum, s) => sum + s.weeklyCompletion, 0) / classStudents.length
  );

  const needsSupport = classStudents.filter(s => s.needsSupport).length;

  return (
    <AppShell>
      <PageHeader
        title="Class Overview"
        subtitle="December 2025 Cohort — Week 4 of 16"
        badge={{ text: 'Teacher View', color: 'purple' }}
      />

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        <StatCard
          label="Total Students"
          value={classStudents.length}
          icon={Users}
          color="indigo"
        />
        <StatCard
          label="Active This Week"
          value={activeStudents}
          icon={Activity}
          color="emerald"
          trend={`${classStudents.length - activeStudents} inactive`}
        />
        <StatCard
          label="Weekly Completion Rate"
          value={`${avgCompletion}%`}
          icon={BarChart2}
          color="blue"
          subtitle="Average across cohort"
        />
        <StatCard
          label="Students Needing Support"
          value={needsSupport}
          icon={AlertTriangle}
          color="rose"
          subtitle="Low engagement flagged"
        />
      </div>

      {/* Students needing support alert */}
      {needsSupport > 0 && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-rose-800 mb-0.5">
              {needsSupport} student{needsSupport > 1 ? 's' : ''} may need support
            </p>
            <p className="text-sm text-rose-700">
              The following students have low weekly completion rates or have not been active recently.
              Consider reaching out directly.
            </p>
          </div>
        </div>
      )}

      {/* Student table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900">Student Progress</h2>
          <p className="text-xs text-slate-500 mt-0.5">All {classStudents.length} students — sorted by completion rate</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span className="flex items-center gap-1">Student <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span className="flex items-center gap-1">Level <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span className="flex items-center gap-1">Week <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider min-w-48">
                  <span className="flex items-center gap-1">Weekly Completion <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span className="flex items-center gap-1">Last Active <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Portfolio
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Certs
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {classStudents
                .sort((a, b) => b.weeklyCompletion - a.weeklyCompletion)
                .map((student) => {
                  const completionColor =
                    student.weeklyCompletion >= 80 ? 'emerald' :
                    student.weeklyCompletion >= 40 ? 'amber' : 'rose';

                  const rowBg = student.needsSupport
                    ? 'bg-rose-50/40 hover:bg-rose-50/60'
                    : 'hover:bg-slate-50/50';

                  const lastActiveLabel = formatLastActive(student.lastActive);
                  const lastActiveColor = lastActiveLabel === 'Today' || lastActiveLabel === 'Yesterday'
                    ? 'text-emerald-600'
                    : parseInt(lastActiveLabel) > 5
                    ? 'text-rose-600'
                    : 'text-slate-600';

                  return (
                    <tr key={student.id} className={`transition-colors ${rowBg}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold flex-shrink-0">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-semibold text-slate-900">{student.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <LevelBadge level={student.level} size="sm" />
                      </td>
                      <td className="px-4 py-4 text-slate-700 font-medium">
                        {student.currentWeek}
                      </td>
                      <td className="px-4 py-4">
                        <div className="min-w-40">
                          <div className="flex justify-between items-center mb-1.5">
                            <span className={`text-xs font-bold ${
                              student.weeklyCompletion >= 80 ? 'text-emerald-700' :
                              student.weeklyCompletion >= 40 ? 'text-amber-700' : 'text-rose-700'
                            }`}>
                              {student.weeklyCompletion}%
                            </span>
                            {student.weeklyCompletion === 100 && (
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                            )}
                          </div>
                          <ProgressBar value={student.weeklyCompletion} color={completionColor} size="sm" />
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`text-sm font-medium ${lastActiveColor}`}>
                          {lastActiveLabel}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-slate-700 font-medium">
                        {student.portfolioItems}
                      </td>
                      <td className="px-4 py-4 text-slate-700 font-medium">
                        {student.certificates}
                      </td>
                      <td className="px-4 py-4">
                        {student.needsSupport ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-100 text-rose-700">
                            <AlertTriangle className="w-3 h-3" />
                            Needs Support
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">
                            <CheckCircle className="w-3 h-3" />
                            On Track
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>

        {/* Table footer */}
        <div className="px-6 py-3 border-t border-slate-100 bg-slate-50">
          <p className="text-xs text-slate-400">
            Showing all {classStudents.length} students in the December 2025 cohort.
            Data last updated: 24 December 2025.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
