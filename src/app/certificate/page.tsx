'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/AppShell';
import PageHeader from '@/components/PageHeader';
import CertificateCard from '@/components/CertificateCard';
import { certificates as mockCertificates } from '@/data/mockData';
import { getCertificates, type Certificate } from '@/lib/store';

export default function CertificatePage() {
  const [localCerts, setLocalCerts] = useState<Certificate[]>([]);

  useEffect(() => {
    setLocalCerts(getCertificates());
  }, []);

  // Merge: local certs first, then mockData certs not already present
  const localIds    = new Set(localCerts.map(c => c.id));
  const allCerts    = [
    ...localCerts,
    ...mockCertificates.filter(mc => !localIds.has(mc.id)),
  ];

  const weeklyCerts = allCerts.filter(c => c.type === 'weekly');
  const levelCerts  = allCerts.filter(c => c.type === 'level');

  return (
    <AppShell>
      <PageHeader
        title="My Certificates"
        subtitle="Certificates earned for completing weekly assignments and achieving level milestones."
        badge={{ text: `${allCerts.length} certificate${allCerts.length !== 1 ? 's' : ''}`, color: 'amber' }}
      />

      {/* Level certificates */}
      {levelCerts.length > 0 && (
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-base font-bold text-slate-900">Level Certificates</h2>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
              {levelCerts.length}
            </span>
          </div>
          <p className="text-sm text-slate-500 mb-4">
            Awarded for demonstrating mastery across all skill types at a given level.
          </p>
          <div className="grid grid-cols-2 gap-5">
            {levelCerts.map(cert => (
              <CertificateCard key={cert.id} certificate={cert} />
            ))}
          </div>
        </div>
      )}

      {/* Weekly certificates */}
      {weeklyCerts.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-base font-bold text-slate-900">Weekly Certificates</h2>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
              {weeklyCerts.length}
            </span>
          </div>
          <p className="text-sm text-slate-500 mb-4">
            Awarded for completing all required tasks in a given week.
          </p>
          <div className="grid grid-cols-3 gap-5">
            {weeklyCerts.map(cert => (
              <CertificateCard key={cert.id} certificate={cert} />
            ))}
          </div>
        </div>
      )}

      {allCerts.length === 0 && (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl font-bold text-slate-400">0</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">No certificates yet</h3>
          <p className="text-slate-500 text-sm">
            Complete your weekly assignment to earn your first certificate.
          </p>
        </div>
      )}
    </AppShell>
  );
}
