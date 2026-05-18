'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BookOpen, AlertCircle, CheckCircle } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', appId: '' });
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.appId) {
      setError('Please enter both your email and App ID.');
      return;
    }
    setError('');
    setConfirmed(true);
  };

  const handleConfirm = () => {
    router.push('/dashboard');
  };

  const handleNotMe = () => {
    setConfirmed(false);
    setForm({ email: '', appId: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-slate-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg mb-4">
            <BookOpen className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">ELP</h1>
          <p className="text-sm text-slate-500 mt-1">English Learning Platform</p>
        </div>

        {!confirmed ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-1">Welcome back</h2>
            <p className="text-sm text-slate-500 mb-6">Enter your email and App ID to continue.</p>

            {error && (
              <div className="flex items-center gap-2 mb-4 p-3 bg-rose-50 border border-rose-200 rounded-lg">
                <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <p className="text-sm text-rose-700">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label htmlFor="appId" className="block text-sm font-medium text-slate-700 mb-1.5">
                  App ID
                </label>
                <input
                  id="appId"
                  type="text"
                  required
                  placeholder="ENG-2026-XX"
                  value={form.appId}
                  onChange={(e) => setForm({ ...form, appId: e.target.value.toUpperCase() })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
                <p className="text-xs text-slate-400 mt-1.5">
                  Your App ID was given to you when you registered.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm transition-colors shadow-sm"
              >
                Log In
              </button>
            </form>

            <p className="text-center text-sm text-slate-500 mt-6">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="text-indigo-600 font-medium hover:text-indigo-700">
                Register here
              </Link>
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-indigo-700">HE</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-1">Welcome back,</h2>
              <p className="text-2xl font-bold text-indigo-700">Hitoshi Eguchi</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6 text-center">
              <p className="text-sm text-slate-600">
                Is this you? Please confirm before continuing.
              </p>
              <div className="mt-3 space-y-1 text-sm">
                <div className="flex justify-center gap-2 text-slate-600">
                  <span className="text-slate-400">App ID:</span>
                  <span className="font-mono font-bold text-slate-800">ENG-2026-HE</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={handleConfirm}
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Yes, continue
              </button>
              <button
                onClick={handleNotMe}
                className="w-full py-3 px-4 bg-white hover:bg-slate-50 text-slate-700 font-medium rounded-lg text-sm border border-slate-200 transition-colors"
              >
                Not me — go back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
