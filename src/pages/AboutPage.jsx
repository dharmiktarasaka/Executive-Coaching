import React from 'react';
import { Award, Shield, BookOpen, Sparkles, CheckCircle2, ArrowRight, Eye, Layers, Zap } from 'lucide-react';

export default function AboutPage({ openBookingModal }) {
  const pillars = [
    {
      icon: Eye,
      title: 'Radical Objectivity',
      color: 'text-secondary',
      border: 'border-secondary/30',
      desc: 'Stripping away cognitive biases and emotional noise to see reality exactly as it is. We build frameworks that allow leaders to observe chaos without absorbing it.'
    },
    {
      icon: Layers,
      title: 'Systemic Architecture',
      color: 'text-tertiary',
      border: 'border-tertiary/30',
      desc: 'Moving beyond isolated problem-solving. We design resilient operational and mental systems that preempt crises and scale effortlessly with organizational growth.'
    },
    {
      icon: Zap,
      title: 'Decisive Execution',
      color: 'text-secondary',
      border: 'border-secondary/30',
      desc: 'Transforming intellectual strategy into ruthless tactical momentum. Ensuring every executive decision cascades into clear organizational action.'
    }
  ];

  const milestones = [
    { year: '2004', title: 'Advisory Firm Founded', desc: 'Established private executive coaching practice for Silicon Valley founders and private equity partners.' },
    { year: '2012', title: 'Fortune 50 Board Mandates', desc: 'Expanded advisory scope to include Fortune 50 CEOs, navigating high-stakes activist board pressures.' },
    { year: '2019', title: '$10B+ Capital Advisory', desc: 'Crossed $10 Billion in cumulative market capitalization advised across technology, healthcare, and finance.' },
    { year: '2026', title: 'Zenith Executive Platform', desc: 'Launched the Zenith 4K Ultra HD digital sanctuary and diagnostic framework for global leaders.' }
  ];

  return (
    <div class="pt-28 pb-20 px-6 lg:px-12 max-w-container-max mx-auto space-y-24">
      {/* Hero Bio Section */}
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-6 space-y-6">
          <div class="inline-flex items-center gap-3">
            <span class="w-8 h-px bg-secondary" />
            <span class="font-label text-xs text-secondary uppercase tracking-[0.25em] font-semibold">Lead Coach & Founder</span>
          </div>

          <h1 class="font-serif text-4xl lg:text-6xl font-bold text-on-surface leading-tight">
            Marcus <br />
            <span class="text-secondary italic font-normal">Aurelius</span>
          </h1>

          <div class="space-y-4 font-sans text-base text-on-surface-variant leading-relaxed">
            <p>
              For over two decades, I have partnered with Fortune 500 CEOs, visionary founders, and elite decision-makers to transform complex challenges into decisive market advantages.
            </p>
            <p>
              My approach marries the rigorous discipline of traditional executive leadership with the profound clarity of stoic philosophy. We do not just optimize performance; we redefine the architect of the decisions.
            </p>
          </div>

          <div class="pt-4 flex items-center gap-4">
            <button
              onClick={() => openBookingModal()}
              class="glass-btn-primary px-8 py-3.5 rounded-xl font-semibold flex items-center gap-2"
            >
              <Sparkles class="w-4 h-4 text-secondary" />
              <span>Book Private Advisory</span>
            </button>
          </div>
        </div>

        {/* Lead Coach Portrait */}
        <div class="lg:col-span-6 relative">
          <div class="absolute inset-0 translate-x-4 translate-y-4 border border-secondary/20 rounded-3xl pointer-events-none" />
          <div class="relative rounded-3xl overflow-hidden glass-panel aspect-[4/5] diffuse-shadow">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80"
              alt="Marcus Aurelius - Lead Coach"
              class="w-full h-full object-cover grayscale-[0.2] contrast-110 hover:scale-105 transition-transform duration-700"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80" />
            <div class="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-surface-container-lowest/80 backdrop-blur-md border border-secondary/30">
              <div class="font-serif font-bold text-lg text-on-surface">Marcus Aurelius</div>
              <div class="font-label text-xs text-secondary">Managing Partner & Principal Executive Coach</div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section class="space-y-12">
        <div class="text-center max-w-2xl mx-auto space-y-3">
          <span class="font-label text-xs uppercase tracking-[0.2em] text-secondary font-semibold">Core Operating Philosophy</span>
          <h2 class="font-serif text-3xl lg:text-5xl font-bold text-on-surface">The Architecture of Clarity</h2>
          <p class="font-sans text-sm text-on-surface-variant">A coaching methodology built on three foundational pillars designed to withstand intense corporate pressure.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <div key={idx} class="glass-panel glass-card-hover rounded-3xl p-8 space-y-6 border border-outline/20">
                <div class={`w-12 h-12 rounded-full border ${pillar.border} flex items-center justify-center bg-surface-container`}>
                  <IconComp class={`w-6 h-6 ${pillar.color}`} />
                </div>
                <h3 class="font-serif text-2xl font-bold text-on-surface">{pillar.title}</h3>
                <p class="font-sans text-sm text-on-surface-variant leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Career Timeline */}
      <section class="glass-panel rounded-3xl p-8 lg:p-14 diffuse-shadow space-y-10">
        <div class="space-y-3">
          <span class="font-label text-xs uppercase tracking-[0.2em] text-secondary font-semibold">Track Record</span>
          <h2 class="font-serif text-3xl font-bold text-on-surface">Advisory Milestones</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          {milestones.map((m, idx) => (
            <div key={idx} class="relative pl-6 border-l-2 border-secondary/30 space-y-2">
              <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-surface border-2 border-secondary" />
              <div class="font-serif text-2xl font-bold text-secondary">{m.year}</div>
              <div class="font-serif font-semibold text-base text-on-surface">{m.title}</div>
              <p class="text-xs text-on-surface-variant leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section class="text-center space-y-6 pt-4">
        <h3 class="font-serif text-3xl font-bold text-on-surface">Initiate Your Leadership Consultation</h3>
        <p class="text-sm text-on-surface-variant max-w-lg mx-auto">
          Direct 1-on-1 access to Marcus Aurelius is arranged strictly via preliminary evaluation.
        </p>
        <button
          onClick={() => openBookingModal()}
          class="glass-btn-primary px-8 py-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 shadow-gold-glow"
        >
          <Sparkles class="w-4 h-4 text-secondary" />
          <span>Schedule Initial Evaluation</span>
        </button>
      </section>
    </div>
  );
}
