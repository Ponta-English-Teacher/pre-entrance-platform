'use client';

import Link from 'next/link';
import { Clock, ChevronRight, CheckCircle2, Circle, PlayCircle } from 'lucide-react';
import LevelBadge from './LevelBadge';

interface Task {
  id: string;
  type: string;
  title: string;
  level: number;
  estimatedMinutes: number;
  status: string;
  description?: string;
}

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

const typeColors: Record<string, string> = {
  Grammar: 'bg-purple-100 text-purple-700',
  Vocabulary: 'bg-blue-100 text-blue-700',
  Dictation: 'bg-cyan-100 text-cyan-700',
  'Intensive Reading': 'bg-green-100 text-green-700',
  'Radio Show Recording': 'bg-rose-100 text-rose-700',
  'Guided Writing': 'bg-amber-100 text-amber-700',
  'Translation Studio': 'bg-orange-100 text-orange-700',
};

const statusConfig: Record<string, { icon: typeof CheckCircle2; label: string; badgeClass: string }> = {
  done: { icon: CheckCircle2, label: 'Done', badgeClass: 'bg-emerald-100 text-emerald-700' },
  'in-progress': { icon: PlayCircle, label: 'In Progress', badgeClass: 'bg-blue-100 text-blue-700' },
  'not-started': { icon: Circle, label: 'Not Started', badgeClass: 'bg-slate-100 text-slate-600' },
};

export default function TaskCard({ task }: TaskCardProps) {
  const typeColor = typeColors[task.type] || 'bg-slate-100 text-slate-700';
  const status = statusConfig[task.status] || statusConfig['not-started'];
  const StatusIcon = status.icon;
  const isDone = task.status === 'done';
  const buttonLabel = task.status === 'done' ? 'Review' : task.status === 'in-progress' ? 'Continue' : 'Start';

  return (
    <div className={`bg-white rounded-xl border shadow-sm hover:shadow-md transition-all duration-200 ${isDone ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200'}`}>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColor}`}>
                {task.type}
              </span>
              <LevelBadge level={task.level} size="sm" />
              <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${status.badgeClass}`}>
                <StatusIcon className="w-3 h-3" />
                {status.label}
              </span>
            </div>
            <h3 className="text-base font-semibold text-slate-900 truncate">{task.title}</h3>
            {task.description && (
              <p className="text-sm text-slate-500 mt-1 line-clamp-2">{task.description}</p>
            )}
            <div className="flex items-center gap-1.5 mt-2 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs">{task.estimatedMinutes} min</span>
            </div>
          </div>
          <Link
            href={`/task/${task.id}`}
            className={`flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isDone
                ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {buttonLabel}
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
