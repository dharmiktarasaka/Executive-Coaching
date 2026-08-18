import React, { useState } from 'react';
import { X, Calendar, Clock, Sparkles, CheckCircle2, User, Mail, Building, ShieldCheck } from 'lucide-react';

export default function BookingModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [selectedTrack, setSelectedTrack] = useState('1on1');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('09:00 AM EST');
  const [formData, setFormData] = useState({ name: '', email: '', company: '', title: '', notes: '' });

  if (!isOpen) return null;

  const tracks = [
    { id: '1on1', title: '1-on-1 Executive Coaching', desc: 'Bespoke high-stakes coaching for CEOs & C-Suite leaders.', duration: '60 min initial session' },
    { id: 'team', title: 'Team Leadership Workshops', desc: 'Alignment & high-performance strategy for executive teams.', duration: 'Half-day / Full-day advisory' },
    { id: 'advisory', title: 'Strategic Advisory', desc: 'Sounding board for corporate reorganization & vision.', duration: 'Retainer / Mandate based' },
  ];

  const times = ['09:00 AM EST', '11:30 AM EST', '02:00 PM EST', '04:30 PM EST'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(3); // Success step
  };

  return (
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-300">
      <div class="glass-panel w-full max-w-2xl rounded-2xl diffuse-shadow border border-secondary/30 overflow-hidden relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          class="absolute top-5 right-5 text-on-surface-variant hover:text-secondary p-1.5 rounded-full bg-surface-container/60 hover:bg-surface-container transition-colors z-10"
        >
          <X class="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div class="p-8 border-b border-outline/10 bg-surface-container/40">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-xs font-label uppercase tracking-widest mb-3">
            <Sparkles class="w-3.5 h-3.5" />
            <span>Executive Consultation</span>
          </div>
          <h3 class="font-serif text-2xl md:text-3xl text-on-surface font-bold">
            Schedule a Private Consultation
          </h3>
          <p class="font-sans text-sm text-on-surface-variant mt-1">
            Initiate a confidential dialogue to evaluate alignment and executive scope.
          </p>
        </div>

        {/* Modal Body */}
        <div class="p-8">
          {step === 1 && (
            <div class="space-y-6">
              <h4 class="font-label text-xs uppercase tracking-widest text-secondary font-semibold">1. Select Coaching Track</h4>
              <div class="grid grid-cols-1 gap-3">
                {tracks.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTrack(t.id)}
                    class={`p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedTrack === t.id
                        ? 'bg-secondary/10 border-secondary text-on-surface shadow-gold-glow'
                        : 'bg-surface-container/30 border-outline/20 hover:border-secondary/40 text-on-surface-variant'
                    }`}
                  >
                    <div class="flex justify-between items-center mb-1">
                      <span class="font-serif font-semibold text-lg text-on-surface">{t.title}</span>
                      <span class="text-xs text-secondary font-label">{t.duration}</span>
                    </div>
                    <p class="text-xs text-on-surface-variant/80">{t.desc}</p>
                  </div>
                ))}
              </div>

              <div class="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  class="glass-btn-primary px-6 py-3 rounded-lg text-sm font-semibold flex items-center gap-2"
                >
                  <span>Continue to Details</span>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} class="space-y-4">
              <h4 class="font-label text-xs uppercase tracking-widest text-secondary font-semibold mb-2">2. Executive Details & Preferred Schedule</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs text-on-surface-variant mb-1 font-medium">Full Name *</label>
                  <div class="relative">
                    <User class="w-4 h-4 text-on-surface-variant/50 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Victoria Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      class="w-full bg-surface-container border border-outline/30 rounded-lg pl-9 pr-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-secondary"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-xs text-on-surface-variant mb-1 font-medium">Corporate Email *</label>
                  <div class="relative">
                    <Mail class="w-4 h-4 text-on-surface-variant/50 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="v.vance@enterprise.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      class="w-full bg-surface-container border border-outline/30 rounded-lg pl-9 pr-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-secondary"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-xs text-on-surface-variant mb-1 font-medium">Organization / Enterprise</label>
                  <div class="relative">
                    <Building class="w-4 h-4 text-on-surface-variant/50 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="e.g. Apex Global Corp"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      class="w-full bg-surface-container border border-outline/30 rounded-lg pl-9 pr-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-secondary"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-xs text-on-surface-variant mb-1 font-medium">Preferred Time Slot</label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    class="w-full bg-surface-container border border-outline/30 rounded-lg px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-secondary"
                  >
                    {times.map((t) => (
                      <option key={t} value={t} class="bg-surface text-on-surface">{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-xs text-on-surface-variant mb-1 font-medium">Primary Leadership Objective / Context</label>
                <textarea
                  rows="3"
                  placeholder="Briefly describe strategic challenges, mandate transitions, or executive focus areas..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  class="w-full bg-surface-container border border-outline/30 rounded-lg p-3 text-sm text-on-surface focus:outline-none focus:border-secondary"
                ></textarea>
              </div>

              <div class="flex items-center justify-between pt-4 border-t border-outline/10">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  class="text-xs text-on-surface-variant hover:text-on-surface underline"
                >
                  ← Back to track selection
                </button>
                <button
                  type="submit"
                  class="glass-btn-primary px-8 py-3 rounded-lg text-sm font-semibold flex items-center gap-2"
                >
                  <ShieldCheck class="w-4 h-4 text-secondary" />
                  <span>Request Advisory Session</span>
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div class="py-8 text-center space-y-4 animate-in zoom-in-95 duration-300">
              <div class="w-16 h-16 rounded-full bg-secondary/20 border border-secondary/40 flex items-center justify-center mx-auto text-secondary shadow-gold-glow">
                <CheckCircle2 class="w-8 h-8" />
              </div>
              <h4 class="font-serif text-2xl text-on-surface font-bold">Session Request Confirmed</h4>
              <p class="text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
                Thank you, <span class="text-secondary font-semibold">{formData.name || 'Executive'}</span>. Your consultation request for <span class="text-on-surface font-medium">{tracks.find(t => t.id === selectedTrack)?.title}</span> has been logged into our confidential advisory register.
              </p>
              <div class="p-4 rounded-xl bg-surface-container/60 border border-outline/20 text-xs text-on-surface-variant/80 max-w-sm mx-auto">
                <div>Preferred Window: <span class="text-secondary">{selectedTime}</span></div>
                <div>Confirmation email dispatched to: <span class="text-on-surface">{formData.email || 'your email'}</span></div>
              </div>
              <button
                onClick={() => { setStep(1); onClose(); }}
                class="glass-btn-primary px-8 py-3 rounded-lg text-sm font-semibold mt-4"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
