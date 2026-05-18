'use client';

import { Award, Star, CheckCircle } from 'lucide-react';

interface Certificate {
  id: string;
  type: string;
  title: string;
  week?: number;
  date: string;
  tasksCompleted?: number;
  level?: number;
  description?: string;
}

interface CertificateCardProps {
  certificate: Certificate;
}

export default function CertificateCard({ certificate }: CertificateCardProps) {
  const isLevel = certificate.type === 'level';

  const formattedDate = new Date(certificate.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 shadow-lg ${
        isLevel
          ? 'border-indigo-300 bg-gradient-to-br from-indigo-50 via-white to-indigo-50'
          : 'border-amber-300 bg-gradient-to-br from-amber-50 via-white to-yellow-50'
      }`}
    >
      {/* Decorative corner accent */}
      <div className={`absolute top-0 right-0 w-24 h-24 opacity-10 ${isLevel ? 'bg-indigo-500' : 'bg-amber-500'}`}
        style={{ borderBottomLeftRadius: '100%' }}
      />
      <div className={`absolute bottom-0 left-0 w-16 h-16 opacity-10 ${isLevel ? 'bg-indigo-500' : 'bg-amber-500'}`}
        style={{ borderTopRightRadius: '100%' }}
      />

      <div className="relative p-6">
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl ${isLevel ? 'bg-indigo-100' : 'bg-amber-100'}`}>
            {isLevel ? (
              <Award className={`w-7 h-7 ${isLevel ? 'text-indigo-600' : 'text-amber-600'}`} />
            ) : (
              <Star className="w-7 h-7 text-amber-600" />
            )}
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
              {isLevel ? 'Level Certificate' : 'Weekly Certificate'}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">{formattedDate}</p>
          </div>
        </div>

        {/* Decorative top border */}
        <div className={`w-full h-px mb-4 ${isLevel ? 'bg-gradient-to-r from-transparent via-indigo-300 to-transparent' : 'bg-gradient-to-r from-transparent via-amber-300 to-transparent'}`} />

        {/* Title */}
        <h3 className={`text-lg font-bold mb-2 ${isLevel ? 'text-indigo-900' : 'text-amber-900'}`}>
          {certificate.title}
        </h3>

        {/* Content */}
        {certificate.description && (
          <p className="text-sm text-slate-600 mb-3">{certificate.description}</p>
        )}

        {certificate.tasksCompleted !== undefined && (
          <div className="flex items-center gap-2 mt-2">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span className="text-sm text-slate-600 font-medium">
              {certificate.tasksCompleted} tasks completed
            </span>
          </div>
        )}

        {certificate.level !== undefined && (
          <div className="flex items-center gap-2 mt-2">
            <div className={`text-xs font-bold px-3 py-1 rounded-full ${isLevel ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'}`}>
              Level {certificate.level}
            </div>
          </div>
        )}

        {/* Decorative bottom border */}
        <div className={`w-full h-px mt-4 ${isLevel ? 'bg-gradient-to-r from-transparent via-indigo-300 to-transparent' : 'bg-gradient-to-r from-transparent via-amber-300 to-transparent'}`} />

        {/* Footer */}
        <div className="mt-3 flex items-center justify-center">
          <p className="text-xs text-slate-400 italic tracking-wide">
            Pre-Entrance English Learning Platform
          </p>
        </div>
      </div>
    </div>
  );
}
