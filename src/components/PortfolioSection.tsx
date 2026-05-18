'use client';

interface PortfolioSectionProps {
  title: string;
  count: number;
  children: React.ReactNode;
  description?: string;
}

export default function PortfolioSection({ title, count, children, description }: PortfolioSectionProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-3">
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700">
          {count}
        </span>
      </div>
      {description && <p className="text-sm text-slate-500 mb-4">{description}</p>}
      <div>{children}</div>
    </div>
  );
}
