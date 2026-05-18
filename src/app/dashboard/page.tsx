'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Calendar, CheckSquare, Folder, ArrowRight, TrendingUp, Award, X } from 'lucide-react';
import AppShell from '@/components/AppShell';
import StatCard from '@/components/StatCard';
import TaskCard from '@/components/TaskCard';
import ProgressBar from '@/components/ProgressBar';
import { currentStudent, weeklyTasks, allTasks } from '@/data/mockData';
import {
  getAllTaskStatuses,
  getWeeklyAssignment,
  getPortfolioItemCount,
  getCertificates,
  checkAndIssueWeeklyCertificate,
  type Certificate,
} from '@/lib/store';

export default function DashboardPage() {
  const [taskStatuses,    setTaskStatuses]    = useState<Record<string, string>>({});
  const [assignmentIds,   setAssignmentIds]   = useState<string[]>([]);
  const [portfolioCount,  setPortfolioCount]  = useState(0);
  const [certCount,       setCertCount]       = useState(0);
  const [newCert,         setNewCert]         = useState<Certificate | null>(null);
  const [dismissedCert,   setDismissedCert]   = useState(false);

  useEffect(() => {
    // Load task statuses
    const statuses = getAllTaskStatuses();
    setTaskStatuses(statuses);

    // Load weekly assignment (fall back to first 5 mock tasks)
    const assignment = getWeeklyAssignment();
    const ids = assignment?.taskIds ?? weeklyTasks.slice(0, 5).map(t => t.id);
    setAssignmentIds(ids);

    // Portfolio and certificate counts
    setPortfolioCount(getPortfolioItemCount());
    const certs = getCertificates();
    setCertCount(certs.length);

    // Check whether we should issue a certificate now
    const newlyEarned = checkAndIssueWeeklyCertificate(
      currentStudent.currentWeek,
      ids,
      currentStudent.recommendedLevel,
    );
    if (newlyEarned) {
      setNewCert(newlyEarned);
      setCertCount(certs.length + 1);
    }
  }, []);

  // Build task list: resolve IDs → task objects, then overlay localStorage status
  const assignmentTasks = assignmentIds
    .map(id => allTasks.find(t => t.id === id))
    .filter((t): t is (typeof allTasks)[number] => t !== undefined)
    .map(task => ({ ...task, status: taskStatuses[task.id] ?? task.status }));

  const doneCount      = assignmentTasks.filter(t => t.status === 'done').length;
  const totalTasks     = assignmentTasks.length;
  const progressPercent = totalTasks > 0 ? Math.round((doneCount / totalTasks) * 100) : 0;

  const today    = new Date();
  const hour     = today.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const dateStr  = today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <AppShell>
      {/* New certificate banner */}
      {newCert && !dismissedCert && (
        <div className="mb-6 flex items-center gap-3 p-4 bg-amber-50 border border-amber-300 rounded-xl shadow-sm">
          <div className="p-2 rounded-lg bg-amber-100 flex-shrink-0">
            <Award className="w-5 h-5 text-amber-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-amber-900">Certificate earned!</p>
            <p className="text-sm text-amber-700">{newCert.title}</p>
          </div>
          <Link
            href="/certificate"
            className="flex-shrink-0 text-sm font-semibold text-amber-700 hover:text-amber-900 underline underline-offset-2"
          >
            View
          </Link>
          <button
            onClick={() => setDismissedCert(true)}
            className="flex-shrink-0 p-1 rounded hover:bg-amber-100 text-amber-500 transition-colors"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Welcome header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          {greeting}, {currentStudent.name.split(' ')[0]}.
        </h1>
        <p className="text-slate-500 text-sm mt-1">{dateStr}</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        <StatCard
          label="Recommended Level"
          value={`Level ${currentStudent.recommendedLevel}`}
          icon={TrendingUp}
          color="indigo"
          subtitle="Based on your diagnosis"
        />
        <StatCard
          label="Current Week"
          value={`${currentStudent.currentWeek} / ${currentStudent.totalWeeks}`}
          icon={Calendar}
          color="blue"
          subtitle="of 16-week programme"
        />
        <StatCard
          label="Tasks Done This Week"
          value={`${doneCount} / ${totalTasks}`}
          icon={CheckSquare}
          color="emerald"
          subtitle="Weekly assignment"
        />
        <StatCard
          label="Portfolio Items"
          value={portfolioCount > 0 ? portfolioCount : 12}
          icon={Folder}
          color="amber"
          subtitle="Items saved"
        />
      </div>

      {/* Weekly Assignment */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              My Weekly Assignment — Week {currentStudent.currentWeek}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {doneCount} of {totalTasks} tasks completed this week
            </p>
          </div>
          <Link
            href="/weekly-assignment"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            Manage Assignment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mb-6">
          <ProgressBar value={progressPercent} color="emerald" size="md" label="Weekly Progress" showPercent />
        </div>

        <div className="space-y-3">
          {assignmentTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-3 gap-4">
        <Link
          href="/portfolio"
          className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group"
        >
          <div className="p-2.5 rounded-lg bg-indigo-50 group-hover:bg-indigo-100 transition-colors">
            <Folder className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">View Full Portfolio</p>
            <p className="text-xs text-slate-500">
              {portfolioCount > 0 ? `${portfolioCount} items saved` : '12 items saved'}
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 ml-auto transition-colors" />
        </Link>

        <Link
          href="/certificate"
          className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-200 transition-all group"
        >
          <div className="p-2.5 rounded-lg bg-amber-50 group-hover:bg-amber-100 transition-colors">
            <BookOpen className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">View Certificates</p>
            <p className="text-xs text-slate-500">
              {certCount > 0 ? `${certCount} certificate${certCount !== 1 ? 's' : ''} earned` : '3 certificates earned'}
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 ml-auto transition-colors" />
        </Link>

        <Link
          href="/weekly-assignment"
          className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all group"
        >
          <div className="p-2.5 rounded-lg bg-emerald-50 group-hover:bg-emerald-100 transition-colors">
            <CheckSquare className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Choose Different Tasks</p>
            <p className="text-xs text-slate-500">Customise your week</p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 ml-auto transition-colors" />
        </Link>
      </div>
    </AppShell>
  );
}
