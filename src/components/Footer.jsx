import React, { useState } from 'react';
import { Award, Mail, Globe, ArrowRight, CheckCircle2, Linkedin, Twitter, Youtube } from 'lucide-react';

export default function Footer({ setActivePage, openBookingModal }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer class="bg-surface-container-lowest text-on-surface-variant pt-20 pb-12 border-t border-outline/10 relative overflow-hidden">
      {/* Glow background accent */}
      <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />

      <div class="max-w-container-max mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
        {/* Brand Summary */}
        <div class="md:col-span-4 space-y-6">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-secondary/10 border border-secondary/30 flex items-center justify-center">
              <Award class="w-5 h-5 text-secondary" />
            </div>
            <div>
              <div class="font-serif font-bold text-xl text-on-surface tracking-tight">ZENITH</div>
              <div class="font-label text-[10px] tracking-[0.25em] text-secondary uppercase font-semibold">Executive Coaching</div>
            </div>
          </div>
          <p class="font-sans text-sm leading-relaxed text-on-surface-variant/80 max-w-sm">
            Transforming high-potential leaders into visionary executives. Precision coaching, strategic foresight, and institutional clarity for global decision-makers.
          </p>
          <div class="flex gap-3 pt-2">
            <a href="#" class="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center border border-outline/20 hover:border-secondary hover:text-secondary transition-colors" aria-label="LinkedIn">
              <Linkedin class="w-4 h-4" />
            </a>
            <a href="#" class="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center border border-outline/20 hover:border-secondary hover:text-secondary transition-colors" aria-label="Twitter">
              <Twitter class="w-4 h-4" />
            </a>
            <a href="#" class="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center border border-outline/20 hover:border-secondary hover:text-secondary transition-colors" aria-label="YouTube">
              <Youtube class="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div class="md:col-span-2 space-y-4">
          <h4 class="font-label text-xs uppercase tracking-[0.2em] text-secondary font-semibold">Navigation</h4>
          <ul class="space-y-3 text-sm">
            <li><button onClick={() => { setActivePage('home'); window.scrollTo(0, 0); }} class="hover:text-secondary transition-colors">Home</button></li>
            <li><button onClick={() => { setActivePage('services'); window.scrollTo(0, 0); }} class="hover:text-secondary transition-colors">Services & Programs</button></li>
            <li><button onClick={() => { setActivePage('about'); window.scrollTo(0, 0); }} class="hover:text-secondary transition-colors">About Lead Coach</button></li>
            <li><button onClick={() => { setActivePage('assessment'); window.scrollTo(0, 0); }} class="hover:text-secondary transition-colors">Leadership Assessment</button></li>
          </ul>
        </div>

        {/* Advisory Services */}
        <div class="md:col-span-2 space-y-4">
          <h4 class="font-label text-xs uppercase tracking-[0.2em] text-secondary font-semibold">Programs</h4>
          <ul class="space-y-3 text-sm">
            <li><span class="hover:text-secondary cursor-pointer" onClick={() => { setActivePage('services'); window.scrollTo(0, 0); }}>1-on-1 Executive Coaching</span></li>
            <li><span class="hover:text-secondary cursor-pointer" onClick={() => { setActivePage('services'); window.scrollTo(0, 0); }}>Team Leadership Workshops</span></li>
            <li><span class="hover:text-secondary cursor-pointer" onClick={() => { setActivePage('services'); window.scrollTo(0, 0); }}>Strategic Advisory</span></li>
            <li><span class="hover:text-secondary cursor-pointer" onClick={() => { setActivePage('services'); window.scrollTo(0, 0); }}>Boardroom Preparation</span></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div class="md:col-span-4 space-y-4">
          <h4 class="font-label text-xs uppercase tracking-[0.2em] text-secondary font-semibold">Executive Insights Briefing</h4>
          <p class="font-sans text-sm text-on-surface-variant/80">
            Receive monthly strategic dispatches on leadership philosophy, crisis navigation, and organizational architecture.
          </p>
          {subscribed ? (
            <div class="p-4 rounded-lg bg-secondary/10 border border-secondary/30 text-secondary text-sm flex items-center gap-3">
              <CheckCircle2 class="w-5 h-5 text-secondary flex-shrink-0" />
              <span>You have been subscribed to the Executive Dispatches.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} class="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter executive email..."
                required
                class="bg-surface-container border border-outline/30 rounded-lg px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-secondary flex-1"
              />
              <button type="submit" class="glass-btn-primary px-4 py-2.5 rounded-lg flex items-center justify-center">
                <ArrowRight class="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      <div class="max-w-container-max mx-auto px-6 lg:px-12 mt-16 pt-8 border-t border-outline/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant/60">
        <div>© 2026 Zenith Executive Coaching. All Rights Reserved.</div>
        <div class="flex gap-6">
          <a href="#" class="hover:text-secondary transition-colors">Privacy Charter</a>
          <a href="#" class="hover:text-secondary transition-colors">Terms of Advisory</a>
          <a href="#" class="hover:text-secondary transition-colors">Security & Ethics</a>
        </div>
      </div>
    </footer>
  );
}
