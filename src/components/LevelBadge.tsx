'use client';

interface LevelBadgeProps {
  level: number;
  size?: 'sm' | 'md' | 'lg';
}

const levelColors: Record<number, string> = {
  1: 'bg-blue-100 text-blue-700 ring-blue-200',
  2: 'bg-emerald-100 text-emerald-700 ring-emerald-200',
  3: 'bg-amber-100 text-amber-700 ring-amber-200',
  4: 'bg-orange-100 text-orange-700 ring-orange-200',
  5: 'bg-red-100 text-red-700 ring-red-200',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1.5 text-sm',
};

export default function LevelBadge({ level, size = 'md' }: LevelBadgeProps) {
  const colorClass = levelColors[level] || 'bg-slate-100 text-slate-700 ring-slate-200';
  const sizeClass = sizeClasses[size];

  return (
    <span className={`inline-flex items-center rounded-full font-semibold ring-1 ring-inset ${colorClass} ${sizeClass}`}>
      Level {level}
    </span>
  );
}
