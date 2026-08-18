import React, { useState } from 'react';
import { Menu, X, ChevronRight, Sparkles, Award } from 'lucide-react';

export default function Navbar({ activePage, setActivePage, openBookingModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services & Programs' },
    { id: 'about', label: 'About Lead Coach' },
    { id: 'assessment', label: 'Executive Assessment' },
  ];

  return (
    <nav class="bg-surface/80 backdrop-blur-xl fixed top-0 w-full z-50 border-b border-secondary/20 shadow-2xl shadow-surface-container-highest/50">
      <div class="flex justify-between items-center px-6 lg:px-12 py-4 max-w-container-max mx-auto">
        {/* Brand Logo */}
        <button 
          onClick={() => { setActivePage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          class="flex items-center gap-3 text-left focus:outline-none group"
        >
          <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-secondary/30 to-secondary/10 border border-secondary/40 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
            <Award class="w-5 h-5 text-secondary" />
          </div>
          <div>
            <div class="font-serif font-bold text-xl tracking-tight text-on-surface group-hover:text-secondary transition-colors">
              ZENITH
            </div>
            <div class="font-label text-[10px] tracking-[0.25em] text-secondary uppercase font-semibold">
              Executive Coaching
            </div>
          </div>
        </button>

        {/* Desktop Links */}
        <div class="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActivePage(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              class={`font-sans text-sm tracking-wide font-medium transition-all duration-300 relative py-1 ${
                activePage === item.id
                  ? 'text-secondary font-semibold'
                  : 'text-on-surface/70 hover:text-secondary'
              }`}
            >
              {item.label}
              {activePage === item.id && (
                <span class="absolute bottom-0 left-0 w-full h-[2px] bg-secondary rounded-full animate-pulse" />
              )}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div class="hidden md:flex items-center gap-4">
          <button
            onClick={() => openBookingModal()}
            class="glass-btn-primary px-6 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 group active:scale-95 transition-transform"
          >
            <Sparkles class="w-4 h-4 text-secondary group-hover:rotate-12 transition-transform" />
            <span>Book a Session</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          class="md:hidden text-on-surface p-2 focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X class="w-6 h-6 text-secondary" /> : <Menu class="w-6 h-6 text-on-surface" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div class="md:hidden bg-surface-container/95 backdrop-blur-2xl border-b border-secondary/20 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActivePage(item.id);
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              class={`w-full text-left py-3 px-4 rounded-lg flex items-center justify-between transition-colors ${
                activePage === item.id
                  ? 'bg-secondary/10 text-secondary font-semibold border border-secondary/30'
                  : 'text-on-surface/80 hover:bg-surface-variant/40'
              }`}
            >
              <span>{item.label}</span>
              <ChevronRight class="w-4 h-4 text-secondary/60" />
            </button>
          ))}
          <div class="pt-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openBookingModal();
              }}
              class="w-full glass-btn-primary py-3 rounded-lg text-center font-semibold flex items-center justify-center gap-2"
            >
              <Sparkles class="w-4 h-4 text-secondary" />
              <span>Book a Session</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
