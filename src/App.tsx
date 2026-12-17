/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FormEvent, useEffect, useState } from 'react';
import { BrandLogo } from './components/BrandLogo';
import { CyberCanvas } from './components/CyberCanvas';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STORAGE_KEY = 'master_tech_waitlist_email';

interface FeedbackState {
  message: string;
  type: 'idle' | 'error' | 'success';
}

export default function App() {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({
    message: '',
    type: 'idle',
  });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setFeedback({
          message: `Launch alert registered locally for ${saved}.`,
          type: 'success',
        });
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !EMAIL_REGEX.test(trimmed)) {
      setFeedback({
        message: 'Please enter a valid email address.',
        type: 'error',
      });
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage errors in restricted contexts
    }

    setFeedback({
      message: `You are on the list. Launch alerts registered for ${trimmed}.`,
      type: 'success',
    });
    setEmail('');
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden">
      {/* Animated Cybersecurity Network Canvas */}
      <CyberCanvas />

      {/* Subtle Grid Overlay */}
      <div
        className="fixed inset-0 cyber-grid pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Ambient Glowing Orbs */}
      <div
        className="fixed -top-40 left-1/2 -translate-x-1/2 w-[38rem] h-[38rem] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none animate-pulse-slow z-0"
        aria-hidden="true"
      />
      <div
        className="fixed -bottom-44 -right-24 w-[32rem] h-[32rem] rounded-full bg-blue-600/10 blur-[110px] pointer-events-none animate-pulse-slow z-0"
        aria-hidden="true"
      />

      {/* Subtle HUD Corner Brackets (Desktop) */}
      <div
        className="hidden sm:block fixed top-6 left-6 w-8 h-8 border-t border-l border-cyan-400/20 rounded-tl-md pointer-events-none z-10"
        aria-hidden="true"
      />
      <div
        className="hidden sm:block fixed top-6 right-6 w-8 h-8 border-t border-r border-cyan-400/20 rounded-tr-md pointer-events-none z-10"
        aria-hidden="true"
      />
      <div
        className="hidden sm:block fixed bottom-6 left-6 w-8 h-8 border-b border-l border-blue-400/20 rounded-bl-md pointer-events-none z-10"
        aria-hidden="true"
      />
      <div
        className="hidden sm:block fixed bottom-6 right-6 w-8 h-8 border-b border-r border-blue-400/20 rounded-br-md pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* Minimal Top Header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-8 flex items-center justify-between gap-8">
        <span className="font-mono text-xs tracking-[0.2em] text-slate-400 uppercase whitespace-nowrap shrink-0">
          MASTER TECH
        </span>
        <div className="hidden sm:flex items-center gap-3 text-xs font-mono tracking-widest text-slate-400 whitespace-nowrap shrink-0">
          <span className="text-cyan-400/90">Cybersecurity &amp; Technology</span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span className="tabular-nums">2027</span>
        </div>
      </header>

      {/* Main Centered Hero */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 sm:py-16 text-center">
        {/* 1. Centered Unmodified Brand Logo */}
        <BrandLogo />

        {/* 2. Brand Heading & Subheading */}
        <div className="animate-fade-up-1 space-y-2.5 sm:space-y-3 mb-8 sm:mb-10 max-w-3xl">
          <h1 className="font-display font-bold text-[clamp(2.35rem,5.5vw,4.5rem)] tracking-tight text-gradient-brand leading-none text-balance">
            MASTER TECH
          </h1>
          <p className="font-mono text-sm sm:text-base md:text-lg tracking-[0.2em] text-cyan-300/90">
            with{' '}
            <span className="text-cyan-400 font-semibold">exploit.eductor</span>
          </p>
        </div>

        {/* Geometric Divider */}
        <div
          className="animate-fade-up-2 flex items-center justify-center gap-3 w-full max-w-xs mb-8 sm:mb-10"
          aria-hidden="true"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-400/40" />
          <span className="w-1.5 h-1.5 rotate-45 border border-cyan-400/70 bg-cyan-400/20" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-400/40" />
        </div>

        {/* 3. Large Elegant COMING SOON Display */}
        <div className="animate-fade-up-2 mb-10 sm:mb-12 max-w-4xl">
          <p className="font-mono text-xs sm:text-sm font-medium tracking-[0.24em] text-cyan-300/90 uppercase mb-4">
            Launching Soon
          </p>

          <h2 className="font-display font-semibold text-[clamp(2.25rem,6.5vw,5.5rem)] tracking-[0.18em] sm:tracking-[0.22em] text-gradient-coming-soon uppercase leading-tight pl-[0.18em] sm:pl-[0.22em] text-balance">
            COMING SOON
          </h2>

          <p className="mt-4 sm:mt-5 max-w-xl mx-auto text-sm sm:text-base text-slate-300/85 font-normal leading-relaxed px-2">
            Engineering a next-generation platform for technology, security
            research, and hands-on mastery.
          </p>
        </div>

        {/* 4. Minimal Client-Side Email Notify Form */}
        <div className="animate-fade-up-3 w-full max-w-md mx-auto">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-1.5 rounded-2xl bg-slate-900/60 border border-slate-700/65 backdrop-blur-xl shadow-2xl shadow-black/50 transition-all duration-200 focus-within:border-cyan-400/55 focus-within:shadow-[0_0_30px_-8px_rgba(34,211,238,0.28)]"
          >
            <label htmlFor="notify-email" className="sr-only">
              Email address for launch notifications
            </label>
            <input
              id="notify-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email for launch alerts"
              className="flex-1 min-h-[44px] bg-transparent px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded-xl"
            />
            <button
              type="submit"
              className="min-h-[44px] px-6 py-2.5 rounded-xl font-display font-semibold text-sm tracking-wide text-[#020611] bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 active:scale-[0.98] transition-all duration-150 shadow-lg shadow-cyan-500/20 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020611]"
            >
              Notify Me
            </button>
          </form>

          <div
            role="status"
            aria-live="polite"
            className={`mt-3 min-h-[1.25rem] text-xs font-mono tracking-wide transition-opacity duration-200 ${
              feedback.type === 'idle'
                ? 'opacity-0'
                : feedback.type === 'error'
                  ? 'opacity-100 text-rose-400'
                  : 'opacity-100 text-cyan-300'
            }`}
          >
            {feedback.message}
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-8 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
        <p>
          &copy; <span className="tabular-nums">2027</span>{' '}
          <span className="text-slate-300">
            MASTER TECH &times; exploit.eductor
          </span>
          . All rights reserved.
        </p>
        <p className="font-mono text-[11px] text-slate-500 tracking-wider">
          exploit.eductor
        </p>
      </footer>
    </div>
  );
}
