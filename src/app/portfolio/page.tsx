'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookOpen, MessageSquare, RefreshCw, PenTool, Mic, Award,
  Calendar, ExternalLink, AlertTriangle,
} from 'lucide-react';
import AppShell from '@/components/AppShell';
import PageHeader from '@/components/PageHeader';
import CertificateCard from '@/components/CertificateCard';
import { portfolioItems, certificates as mockCertificates } from '@/data/mockData';
import {
  getPortfolio,
  getCertificates,
  type Portfolio,
  type Certificate,
} from '@/lib/store';

const difficultyColors: Record<string, string> = {
  high:   'bg-rose-100 text-rose-700',
  medium: 'bg-amber-100 text-amber-700',
  low:    'bg-emerald-100 text-emerald-700',
};

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState('glossary');

  // Local portfolio loaded from localStorage
  const [local,      setLocal]      = useState<Portfolio>({ vocabularyGlossary: [], writingSamples: [], speakingSamples: [] });
  const [localCerts, setLocalCerts] = useState<Certificate[]>([]);

  useEffect(() => {
    setLocal(getPortfolio());
    setLocalCerts(getCertificates());
  }, []);

  // ── Merged data ────────────────────────────────────────────────────────

  // Glossary: user-saved first, then mockData items not yet in local
  const localWords = new Set(local.vocabularyGlossary.map(w => w.word.toLowerCase()));
  const mergedGlossary = [
    ...local.vocabularyGlossary,
    ...portfolioItems.vocabularyGlossary.filter(mi => !localWords.has(mi.word.toLowerCase())),
  ];

  // Writing: user-saved items, fall back to mockData if none
  const mergedWriting = local.writingSamples.length > 0
    ? local.writingSamples
    : portfolioItems.writingSamples;

  // Speaking: user-saved items, fall back to mockData if none
  const mergedSpeaking = local.speakingSamples.length > 0
    ? local.speakingSamples
    : portfolioItems.speakingSamples;

  // Certificates: local first, then mockData ones not already present
  const localCertIds = new Set(localCerts.map(c => c.id));
  const mergedCerts = [
    ...localCerts,
    ...mockCertificates.filter(mc => !localCertIds.has(mc.id)),
  ];

  const totalItems =
    mergedGlossary.length +
    portfolioItems.phrasalExpressions.length +
    mergedWriting.length +
    mergedSpeaking.length;

  // ── Tab definitions ────────────────────────────────────────────────────

  const tabs = [
    { id: 'glossary',    label: 'Vocabulary Glossary',    icon: BookOpen,     count: mergedGlossary.length },
    { id: 'phrases',     label: 'Phrasal Expressions',    icon: MessageSquare, count: portfolioItems.phrasalExpressions.length },
    { id: 'relearning',  label: 'Relearning Queue',       icon: RefreshCw,    count: portfolioItems.relearningQueue.length },
    { id: 'writing',     label: 'Writing Portfolio',      icon: PenTool,      count: mergedWriting.length },
    { id: 'speaking',    label: 'Speaking Portfolio',     icon: Mic,          count: mergedSpeaking.length },
    { id: 'certificates',label: 'Certificates',           icon: Award,        count: mergedCerts.length },
  ];

  return (
    <AppShell>
      <PageHeader
        title="My Portfolio"
        subtitle="Your personal collection of vocabulary, writing samples, recordings, and certificates."
        badge={{ text: `${totalItems} items`, color: 'indigo' }}
      />

      {/* Tab nav */}
      <div className="flex gap-1 mb-6 bg-slate-100 p-1 rounded-xl overflow-x-auto">
        {tabs.map((tab) => {
          const Icon     = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                isActive ? 'bg-white text-indigo-700 shadow-sm font-semibold' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                isActive ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200 text-slate-500'
              }`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Vocabulary Glossary ── */}
      {activeTab === 'glossary' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold text-slate-900">Vocabulary Glossary</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Words saved from your tasks.
                {local.vocabularyGlossary.length > 0 && (
                  <span className="ml-2 text-indigo-600 font-medium">
                    {local.vocabularyGlossary.length} added by you.
                  </span>
                )}
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Word</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Definition</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Example Sentence</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Source</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Saved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {mergedGlossary.map((item) => (
                  <tr key={item.word} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-900">{item.word}</td>
                    <td className="px-4 py-4 text-slate-700 max-w-48">{item.definition}</td>
                    <td className="px-4 py-4 text-slate-600 italic max-w-56">
                      {item.example ? <>&ldquo;{item.example}&rdquo;</> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-400">{item.sourceTask}</td>
                    <td className="px-4 py-4 text-xs text-slate-400 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {item.savedDate}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Phrasal Expressions ── */}
      {activeTab === 'phrases' && (
        <div>
          <p className="text-sm text-slate-500 mb-4">Key phrases and expressions collected from your tasks.</p>
          <div className="grid grid-cols-1 gap-4">
            {portfolioItems.phrasalExpressions.map((item) => (
              <div key={item.phrase} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="text-base font-bold text-slate-900">{item.phrase}</p>
                    <p className="text-sm text-indigo-600 mt-0.5">{item.meaning}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-400 flex-shrink-0">
                    <Calendar className="w-3 h-3" />
                    {item.savedDate}
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-700 italic">&ldquo;{item.example}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Relearning Queue ── */}
      {activeTab === 'relearning' && (
        <div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              These words need review. They have been flagged based on your performance in previous tasks.
              Review them before their next due date.
            </p>
          </div>
          <div className="space-y-3">
            {portfolioItems.relearningQueue.map((item) => (
              <div key={item.word} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
                <div className="flex-1">
                  <p className="text-base font-bold text-slate-900">{item.word}</p>
                  <p className="text-xs text-slate-400 mt-1">Last seen: {item.lastSeen}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${difficultyColors[item.difficulty]}`}>
                    {item.difficulty} difficulty
                  </span>
                  <div className="text-right">
                    <p className="text-xs text-slate-500 font-medium">Next Review</p>
                    <p className="text-sm font-bold text-rose-600">{item.nextReview}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Writing Portfolio ── */}
      {activeTab === 'writing' && (
        <div>
          <p className="text-sm text-slate-500 mb-4">
            Writing samples saved from your weekly assignments.
            {local.writingSamples.length > 0 && (
              <span className="ml-2 text-indigo-600 font-medium">{local.writingSamples.length} saved by you.</span>
            )}
          </p>
          <div className="grid grid-cols-2 gap-4">
            {mergedWriting.map((sample, idx) => (
              <div key={`${sample.title}-${idx}`} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-base font-bold text-slate-900">{sample.title}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-slate-400">Week {sample.week}</span>
                      <span className="text-xs text-slate-400">{sample.date}</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                        Level {sample.level}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 flex-shrink-0" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 italic">
                  &ldquo;{sample.preview}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Speaking Portfolio ── */}
      {activeTab === 'speaking' && (
        <div>
          <p className="text-sm text-slate-500 mb-4">
            Radio show recordings from your weekly assignments.
            {local.speakingSamples.length > 0 && (
              <span className="ml-2 text-indigo-600 font-medium">{local.speakingSamples.length} saved by you.</span>
            )}
          </p>
          <div className="space-y-3">
            {mergedSpeaking.map((sample, idx) => {
              // Local samples have script/reflection; mockData samples have duration
              const isLocal = 'script' in sample;
              return (
                <div key={`${sample.title}-${idx}`} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center flex-shrink-0">
                    <Mic className="w-6 h-6 text-rose-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-bold text-slate-900">{sample.title}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-slate-400">Week {sample.week}</span>
                      <span className="text-xs text-slate-400">{sample.date}</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                        Level {sample.level}
                      </span>
                    </div>
                    {isLocal && sample.script && (
                      <p className="text-xs text-slate-400 mt-1 italic line-clamp-1">
                        Script: &ldquo;{sample.script.slice(0, 80)}{sample.script.length > 80 ? '...' : ''}&rdquo;
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    {'duration' in sample && (
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Duration</p>
                        <p className="text-sm font-bold text-slate-800">{String(sample.duration)}</p>
                      </div>
                    )}
                    <button className="flex items-center gap-1.5 px-3 py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 text-sm font-medium rounded-lg border border-rose-100 transition-colors">
                      <Mic className="w-3.5 h-3.5" />
                      Play
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Certificates ── */}
      {activeTab === 'certificates' && (
        <div>
          <p className="text-sm text-slate-500 mb-6">
            Certificates earned for completing weekly assignments and levels.
            {localCerts.length > 0 && (
              <span className="ml-2 text-indigo-600 font-medium">{localCerts.length} earned by you.</span>
            )}
          </p>
          <Link href="/certificate" className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 font-medium mb-5">
            <ExternalLink className="w-4 h-4" />
            View full certificate page
          </Link>
          <div className="grid grid-cols-2 gap-5">
            {mergedCerts.map((cert) => (
              <CertificateCard key={cert.id} certificate={cert} />
            ))}
          </div>
        </div>
      )}
    </AppShell>
  );
}
