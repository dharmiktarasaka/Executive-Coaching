import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck, Sparkles, Building2, TrendingUp, Brain, Award, Users, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function HomePage({ setActivePage, openBookingModal }) {
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      title: "Radical Objectivity",
      desc: "Stripping away cognitive biases and emotional noise to see reality exactly as it is. We build frameworks that allow leaders to observe chaos without absorbing it.",
      metrics: "99.2% Blindspot Elimination Rate"
    },
    {
      title: "Systemic Architecture",
      desc: "Moving beyond isolated problem-solving. We design resilient operational and mental systems that preempt crises and scale effortlessly with enterprise growth.",
      metrics: "3.5x Decision Speed Acceleration"
    },
    {
      title: "Decisive Execution",
      desc: "Instilling absolute clarity and alignment across executive tiers. Turning complex long-term vision into relentless tactical velocity.",
      metrics: "$14B+ Board Capital Managed"
    }
  ];

  return (
    <div class="space-y-24 pb-20">
      {/* Hero Section */}
      <section class="relative min-h-[90vh] flex items-center justify-center pt-28 overflow-hidden px-6 lg:px-12">
        {/* Background Image Overlay with 4K Ultra HD styling */}
        <div class="absolute inset-0 z-0">
          <div class="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background z-10" />
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=80"
            alt="Executive Setting"
            class="w-full h-full object-cover object-center grayscale-[0.25] contrast-125 scale-105 animate-pulse-slow"
          />
        </div>

        <div class="relative z-20 max-w-container-max mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 space-y-8">
            <div class="inline-flex items-center gap-2 px-4 py-1.5 border border-secondary/30 rounded-full bg-surface-container-lowest/60 backdrop-blur-md">
              <Sparkles class="w-3.5 h-3.5 text-secondary animate-spin-slow" />
              <span class="font-label text-xs text-secondary uppercase tracking-[0.2em] font-semibold">Elite Leadership Advisory</span>
            </div>

            <h1 class="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-on-surface leading-[1.1] tracking-tight">
              Mastering the Art of <br />
              <span class="text-secondary italic font-normal">Executive Leadership</span>
            </h1>

            <p class="font-sans text-lg md:text-xl text-on-surface-variant max-w-2xl leading-relaxed">
              We transform high-potential leaders into visionary executives. Through precision coaching and strategic foresight, we build the architects of tomorrow's global enterprises.
            </p>

            <div class="flex flex-col sm:flex-row gap-5 pt-4">
              <button
                onClick={() => openBookingModal()}
                class="glass-btn-primary px-8 py-4 rounded-xl text-base font-semibold flex items-center justify-center gap-3 hover:shadow-gold-glow active:scale-95 transition-all"
              >
                <span>Begin the Journey</span>
                <ArrowRight class="w-5 h-5 text-secondary" />
              </button>
              <button
                onClick={() => { setActivePage('services'); window.scrollTo(0, 0); }}
                class="px-8 py-4 border border-outline/40 hover:border-secondary/50 rounded-xl text-on-surface font-medium flex items-center justify-center gap-3 transition-all bg-surface-container/30 backdrop-blur-md"
              >
                <span>Explore Advisory Scope</span>
                <ArrowUpRight class="w-5 h-5 text-on-surface-variant" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-70">
          <span class="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Scroll to Explore</span>
          <div class="w-5 h-9 rounded-full border-2 border-secondary/40 flex justify-center p-1">
            <div class="w-1 h-2 bg-secondary rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Metrics Banner */}
      <section class="max-w-container-max mx-auto px-6 lg:px-12">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl glass-panel diffuse-shadow">
          <div class="text-center space-y-1">
            <div class="font-serif text-3xl lg:text-4xl font-bold text-secondary">$14B+</div>
            <div class="font-label text-xs uppercase tracking-wider text-on-surface-variant">Enterprise Value Coached</div>
          </div>
          <div class="text-center space-y-1">
            <div class="font-serif text-3xl lg:text-4xl font-bold text-tertiary">340+</div>
            <div class="font-label text-xs uppercase tracking-wider text-on-surface-variant">C-Suite Alumni</div>
          </div>
          <div class="text-center space-y-1">
            <div class="font-serif text-3xl lg:text-4xl font-bold text-secondary">98.4%</div>
            <div class="font-label text-xs uppercase tracking-wider text-on-surface-variant">Board Approval Index</div>
          </div>
          <div class="text-center space-y-1">
            <div class="font-serif text-3xl lg:text-4xl font-bold text-tertiary">22+</div>
            <div class="font-label text-xs uppercase tracking-wider text-on-surface-variant">Years Advisory Legacy</div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Who We Help */}
      <section class="max-w-container-max mx-auto px-6 lg:px-12 space-y-12">
        <div>
          <h2 class="font-serif text-3xl lg:text-5xl font-bold text-on-surface mb-3">Who We Help</h2>
          <div class="w-20 h-1 bg-secondary rounded-full" />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Card (Spans 2 Cols) */}
          <div class="md:col-span-2 glass-panel rounded-3xl diffuse-shadow p-8 lg:p-12 flex flex-col justify-end relative overflow-hidden shimmer-card min-h-[380px] group">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1600&q=80"
              alt="C-Suite Executives"
              class="absolute inset-0 w-full h-full object-cover object-center opacity-30 group-hover:opacity-45 transition-opacity duration-700 grayscale-[0.3]"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-transparent" />
            <div class="relative z-10 space-y-4">
              <div class="w-12 h-12 rounded-full bg-secondary/15 flex items-center justify-center border border-secondary/30 text-secondary">
                <Building2 class="w-6 h-6" />
              </div>
              <h3 class="font-serif text-3xl text-on-surface font-bold">C-Suite Executives</h3>
              <p class="font-sans text-base text-on-surface-variant max-w-lg leading-relaxed">
                Navigating complex board dynamics, driving global enterprise strategy, and establishing enduring corporate legacies amidst unprecedented industry turbulence.
              </p>
              <button 
                onClick={() => openBookingModal()}
                class="inline-flex items-center gap-2 text-secondary font-label text-xs uppercase tracking-widest hover:translate-x-1 transition-transform pt-2"
              >
                <span>Request Executive Advisory</span>
                <ChevronRight class="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Small Card 1 */}
          <div class="glass-panel rounded-3xl diffuse-shadow p-8 flex flex-col justify-between relative overflow-hidden shimmer-card">
            <div class="space-y-4">
              <div class="w-10 h-10 rounded-full bg-tertiary/15 flex items-center justify-center border border-tertiary/30 text-tertiary">
                <TrendingUp class="w-5 h-5" />
              </div>
              <h3 class="font-serif text-2xl font-semibold text-on-surface">High-Growth Founders</h3>
              <p class="font-sans text-sm text-on-surface-variant leading-relaxed">
                Scaling leadership bandwidth and organizational capacity to match exponential company valuation growth.
              </p>
            </div>
            <button 
              onClick={() => { setActivePage('services'); window.scrollTo(0, 0); }}
              class="text-secondary font-label text-xs uppercase tracking-widest flex items-center gap-2 pt-6 group"
            >
              <span>Learn More</span>
              <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Small Card 2 */}
          <div class="glass-panel rounded-3xl diffuse-shadow p-8 flex flex-col justify-between relative overflow-hidden shimmer-card">
            <div class="space-y-4">
              <div class="w-10 h-10 rounded-full bg-secondary/15 flex items-center justify-center border border-secondary/30 text-secondary">
                <Brain class="w-5 h-5" />
              </div>
              <h3 class="font-serif text-2xl font-semibold text-on-surface">Transitioning Leaders</h3>
              <p class="font-sans text-sm text-on-surface-variant leading-relaxed">
                Accelerating authority and strategic execution during critical career pivots, M&A integration, or new board mandates.
              </p>
            </div>
            <button 
              onClick={() => { setActivePage('services'); window.scrollTo(0, 0); }}
              class="text-secondary font-label text-xs uppercase tracking-widest flex items-center gap-2 pt-6 group"
            >
              <span>Learn More</span>
              <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Card 3 (Spans 2 Cols) */}
          <div class="md:col-span-2 glass-panel rounded-3xl diffuse-shadow p-8 flex flex-col justify-between relative overflow-hidden shimmer-card">
            <div class="space-y-4">
              <div class="w-10 h-10 rounded-full bg-tertiary/15 flex items-center justify-center border border-tertiary/30 text-tertiary">
                <Users class="w-5 h-5" />
              </div>
              <h3 class="font-serif text-2xl font-semibold text-on-surface">Enterprise Leadership Teams</h3>
              <p class="font-sans text-sm text-on-surface-variant max-w-xl leading-relaxed">
                Forging unified strategic vision across fragmented business units, eliminating cross-functional friction, and aligning operational teams with board expectations.
              </p>
            </div>
            <button 
              onClick={() => openBookingModal()}
              class="text-secondary font-label text-xs uppercase tracking-widest flex items-center gap-2 pt-6 group"
            >
              <span>Book Workshop Advisory</span>
              <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Methodology Tabbed Section */}
      <section class="max-w-container-max mx-auto px-6 lg:px-12 py-12">
        <div class="glass-panel rounded-3xl p-8 lg:p-14 diffuse-shadow border border-secondary/20 relative overflow-hidden">
          <div class="max-w-3xl space-y-4 mb-10">
            <span class="font-label text-xs text-secondary uppercase tracking-[0.2em] font-semibold">The Architecture of Clarity</span>
            <h2 class="font-serif text-3xl lg:text-4xl font-bold text-on-surface">
              A Coaching Methodology Built for High-Stakes Environments
            </h2>
          </div>

          {/* Tabs Navigation */}
          <div class="flex flex-wrap gap-4 border-b border-outline/20 pb-6 mb-8">
            {pillars.map((pillar, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                class={`px-6 py-3 rounded-xl font-label text-xs uppercase tracking-wider font-semibold transition-all ${
                  activeTab === idx
                    ? 'bg-secondary/20 text-secondary border border-secondary/40 shadow-gold-glow'
                    : 'text-on-surface-variant/70 hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {pillar.title}
              </button>
            ))}
          </div>

          {/* Active Tab Content */}
          <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div class="md:col-span-8 space-y-4">
              <h3 class="font-serif text-2xl font-bold text-on-surface">
                Pillar {activeTab + 1}: {pillars[activeTab].title}
              </h3>
              <p class="font-sans text-base text-on-surface-variant leading-relaxed">
                {pillars[activeTab].desc}
              </p>
              <div class="pt-2 flex items-center gap-3 text-secondary font-label text-sm font-semibold">
                <CheckCircle2 class="w-5 h-5 text-secondary" />
                <span>Impact Metric: {pillars[activeTab].metrics}</span>
              </div>
            </div>

            <div class="md:col-span-4 p-6 rounded-2xl bg-surface-container/60 border border-outline/20 text-center space-y-3">
              <Award class="w-10 h-10 text-secondary mx-auto" />
              <div class="font-serif font-semibold text-lg text-on-surface">Validated Excellence</div>
              <p class="text-xs text-on-surface-variant">Tested across Fortune 500 boardrooms and high-stakes tech valuations.</p>
              <button
                onClick={() => openBookingModal()}
                class="glass-btn-primary w-full py-2.5 rounded-lg text-xs font-semibold"
              >
                Explore pillar implementation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section class="max-w-container-max mx-auto px-6 lg:px-12">
        <div class="p-12 rounded-3xl bg-gradient-to-r from-surface-container via-surface-container-high to-surface-container border border-secondary/30 diffuse-shadow text-center space-y-6 relative overflow-hidden">
          <div class="w-16 h-16 rounded-full bg-secondary/15 border border-secondary/40 flex items-center justify-center mx-auto text-secondary shadow-gold-glow">
            <ShieldCheck class="w-8 h-8" />
          </div>
          <h2 class="font-serif text-3xl md:text-4xl font-bold text-on-surface max-w-2xl mx-auto">
            Ready to Redefine Your Executive Trajectory?
          </h2>
          <p class="font-sans text-sm md:text-base text-on-surface-variant max-w-xl mx-auto">
            Engagements are strictly limited to maintain absolute depth of counsel. Secure your confidential advisory consultation today.
          </p>
          <div>
            <button
              onClick={() => openBookingModal()}
              class="glass-btn-primary px-10 py-4 rounded-xl font-semibold text-base inline-flex items-center gap-3 shadow-gold-glow"
            >
              <Sparkles class="w-5 h-5 text-secondary" />
              <span>Book a Private Session</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
