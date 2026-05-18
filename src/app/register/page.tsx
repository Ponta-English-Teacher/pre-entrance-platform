'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Copy, CheckCircle } from 'lucide-react';

function generateAppId() {
  const prefix = 'ENG-2026-';
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const suffix = Array.from({ length: 2 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return prefix + suffix;
}

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);
  const [appId] = useState(generateAppId());
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email) {
      setSubmitted(true);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(appId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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

        {!submitted ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-1">Create your account</h2>
            <p className="text-sm text-slate-500 mb-6">Register to begin your pre-entrance English programme.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="e.g. Hitoshi Eguchi"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>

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
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Your App ID
                </label>
                <div className="w-full px-4 py-2.5 rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-800 text-sm font-mono font-semibold flex items-center justify-between">
                  <span>{appId}</span>
                  <span className="text-xs text-indigo-500 font-sans font-normal">Auto-generated</span>
                </div>
                <p className="text-xs text-slate-500 mt-1.5">
                  This is your unique App ID. You will need it — along with your email — to log in.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm transition-colors shadow-sm"
              >
                Create Account
              </button>
            </form>

            <p className="text-center text-sm text-slate-500 mt-6">
              Already registered?{' '}
              <Link href="/login" className="text-indigo-600 font-medium hover:text-indigo-700">
                Log in
              </Link>
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Registration complete!</h2>
              <p className="text-sm text-slate-500 mt-2">
                Welcome, <span className="font-semibold text-slate-700">{form.name}</span>. Your account has been created.
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-6">
              <p className="text-sm font-semibold text-amber-800 mb-3">
                Please keep your login details in a safe place. You will need both when you log in again.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">Email</span>
                  <span className="font-medium text-slate-900">{form.email}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">App ID</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900 text-base">{appId}</span>
                    <button
                      onClick={handleCopy}
                      className="p-1 rounded hover:bg-amber-100 text-amber-600 transition-colors"
                      title="Copy App ID"
                    >
                      {copied ? <CheckCircle className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/login"
              className="block w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm text-center transition-colors shadow-sm"
            >
              Proceed to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
