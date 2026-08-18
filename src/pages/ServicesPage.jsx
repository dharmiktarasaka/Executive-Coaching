import React, { useState } from 'react';
import { User, Users, Lightbulb, CheckCircle2, ArrowRight, Shield, Award, Sparkles, ChevronDown } from 'lucide-react';

export default function ServicesPage({ openBookingModal }) {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: '1on1',
      icon: User,
      title: '1-on-1 Executive Coaching',
      tagline: 'Bespoke, high-stakes individual advisory for CEOs & C-Suite decision makers.',
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      bullets: [
        'Personalized Leadership Assessment & Psychometric Analysis',
        'Strategic Blindspot Mitigation & Bias Neutralization',
        'High-Stakes Boardroom Communication & Negotiation Mastery',
        'Crisis Response Protocols & Executive Stamina Optimization'
      ],
      details: 'Designed exclusively for top-tier leaders navigating immense pressure. We provide an unvarnished sounding board to refine decision-making and elevate personal influence.'
    },
    {
      id: 'team',
      icon: Users,
      title: 'Team Leadership Workshops',
      tagline: 'Rigorous interactive alignment sessions for executive committees and leadership teams.',
      img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
      bullets: [
        'Alignment on Core 3-Year Strategic Objectives',
        'Conflict Resolution Frameworks & Psychological Safety',
        'Cross-Functional Execution Synergy Across Silos',
        'High-Velocity Decision Protocols for Enterprise Teams'
      ],
      details: 'Transform group dynamics from fragmented siloing into a high-octane unit. Workshops are immersive, hands-on, and calibrated directly to your current strategic mandate.'
    },
    {
      id: 'advisory',
      icon: Lightbulb,
      title: 'Strategic Advisory & Board Alignment',
      tagline: 'Objective, high-level counsel for Founders, CEOs, and Enterprise Boards.',
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
      bullets: [
        'Vision & Mission Clarification for Capital Markets',
        'Organizational Design & Executive Succession Planning',
        'Boardroom Positioning & Governance Stress-Testing',
        'Post-M&A Integration & Culture Synthesis'
      ],
      details: 'We serve as long-term strategic advisors, evaluating capital allocation decisions, leadership architecture, and organizational positioning for sustained market dominance.'
    }
  ];

  return (
    <div class="pt-28 pb-20 px-6 lg:px-12 max-w-container-max mx-auto space-y-16">
      {/* Hero Section */}
      <section class="max-w-3xl space-y-6">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-xs font-label uppercase tracking-widest">
          <Award class="w-3.5 h-3.5" />
          <span>Tailored Advisory Programs</span>
        </div>
        <h1 class="font-serif text-4xl lg:text-6xl font-bold text-on-surface">
          Executive Programs & Services
        </h1>
        <p class="font-sans text-lg text-on-surface-variant leading-relaxed">
          Tailored programs designed to elevate leadership, refine strategic foresight, and drive organizational excellence through precision coaching.
        </p>
      </section>

      {/* Services Grid */}
      <section class="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service) => {
          const IconComp = service.icon;
          return (
            <article
              key={service.id}
              class="glass-panel glass-card-hover rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden shimmer-card group border border-outline/20"
            >
              <div class="space-y-6">
                {/* Image Header */}
                <div class="h-48 rounded-2xl overflow-hidden relative">
                  <img
                    src={service.img}
                    alt={service.title}
                    class="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                  <div class="absolute top-4 right-4 bg-surface-container-lowest/80 backdrop-blur-md p-2.5 rounded-full border border-secondary/30 text-secondary">
                    <IconComp class="w-5 h-5" />
                  </div>
                </div>

                <h2 class="font-serif text-2xl font-bold text-on-surface">{service.title}</h2>
                <p class="font-sans text-sm text-on-surface-variant leading-relaxed">
                  {service.tagline}
                </p>

                {/* Bullets */}
                <ul class="space-y-3 pt-2 text-xs text-on-surface-variant/90">
                  {service.bullets.map((b, idx) => (
                    <li key={idx} class="flex items-start gap-2.5">
                      <CheckCircle2 class="w-4 h-4 text-tertiary flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div class="pt-8">
                <button
                  onClick={() => openBookingModal()}
                  class="glass-btn-primary w-full py-3.5 rounded-xl text-xs font-label uppercase tracking-widest font-semibold flex items-center justify-center gap-2 group-hover:shadow-gold-glow"
                >
                  <span>Book Consultation</span>
                  <ArrowRight class="w-4 h-4 text-secondary group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Process Matrix */}
      <section class="glass-panel rounded-3xl p-8 lg:p-12 diffuse-shadow space-y-8">
        <div class="text-center max-w-2xl mx-auto space-y-3">
          <span class="font-label text-xs uppercase tracking-[0.2em] text-secondary font-semibold">Structured Engagement Model</span>
          <h2 class="font-serif text-3xl font-bold text-on-surface">How We Work with Decision-Makers</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4">
          <div class="p-6 rounded-2xl bg-surface-container/40 border border-outline/10 space-y-3">
            <div class="font-serif text-3xl font-bold text-secondary">01</div>
            <div class="font-serif font-semibold text-lg text-on-surface">Diagnostic Intake</div>
            <p class="text-xs text-on-surface-variant leading-relaxed">Comprehensive 360 leadership audit, blindspot identification, and strategic alignment map.</p>
          </div>

          <div class="p-6 rounded-2xl bg-surface-container/40 border border-outline/10 space-y-3">
            <div class="font-serif text-3xl font-bold text-tertiary">02</div>
            <div class="font-serif font-semibold text-lg text-on-surface">Custom Blueprint</div>
            <p class="text-xs text-on-surface-variant leading-relaxed">Designing personalized decision frameworks, communication protocols, and execution rituals.</p>
          </div>

          <div class="p-6 rounded-2xl bg-surface-container/40 border border-outline/10 space-y-3">
            <div class="font-serif text-3xl font-bold text-secondary">03</div>
            <div class="font-serif font-semibold text-lg text-on-surface">High-Stakes Cadence</div>
            <p class="text-xs text-on-surface-variant leading-relaxed">Bi-weekly 1-on-1 advisory sessions, real-time board deck reviews, and crisis availability.</p>
          </div>

          <div class="p-6 rounded-2xl bg-surface-container/40 border border-outline/10 space-y-3">
            <div class="font-serif text-3xl font-bold text-tertiary">04</div>
            <div class="font-serif font-semibold text-lg text-on-surface">Institutional Legacy</div>
            <p class="text-xs text-on-surface-variant leading-relaxed">Measuring strategic velocity, board satisfaction, and sustainable executive autonomy.</p>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section class="text-center space-y-6 pt-8">
        <h3 class="font-serif text-3xl font-bold text-on-surface">Require a Bespoke Enterprise Mandate?</h3>
        <p class="text-sm text-on-surface-variant max-w-lg mx-auto">
          Custom retainers and board-level advisory engagements are tailored to your company size and strategic complexity.
        </p>
        <button
          onClick={() => openBookingModal()}
          class="glass-btn-primary px-8 py-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
        >
          <Sparkles class="w-4 h-4 text-secondary" />
          <span>Discuss Enterprise Mandate</span>
        </button>
      </section>
    </div>
  );
}
