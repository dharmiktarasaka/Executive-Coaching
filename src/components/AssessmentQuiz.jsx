import React, { useState } from 'react';
import { Sparkles, Award, ArrowRight, RefreshCw, CheckCircle2, ChevronRight, Shield } from 'lucide-react';

export default function AssessmentQuiz({ openBookingModal }) {
  const questions = [
    {
      id: 1,
      question: "How do you rate your team's decision-making speed during high-ambiguity market shifts?",
      options: [
        { text: "Seamless & Decisive: Frameworks allow immediate execution.", score: 25 },
        { text: "Moderate: Delays occur due to consensus gathering or review loops.", score: 15 },
        { text: "Reactive: Decisions are frequently bottlenecked at the top level.", score: 5 },
      ]
    },
    {
      id: 2,
      question: "When evaluating strategic blindspots, how proactive is your leadership foresight?",
      options: [
        { text: "Systematic: We conduct stress-tests and scenario modeling routinely.", score: 25 },
        { text: "Periodic: Blindspots are evaluated during quarterly board reviews.", score: 15 },
        { text: "Ad-hoc: Strategy is revised mainly after unexpected market friction.", score: 5 },
      ]
    },
    {
      id: 3,
      question: "What is your primary focus for personal executive growth over the next 12 months?",
      options: [
        { text: "Mastering C-Suite Boardroom Influence & Global Capital Strategy.", score: 25 },
        { text: "Scaling Organizational Culture & High-Velocity Leadership Teams.", score: 25 },
        { text: "Accelerating Personal Performance & Radical Mental Clarity.", score: 25 },
      ]
    },
    {
      id: 4,
      question: "How clear is your organization's 3-year vision to lower-level execution teams?",
      options: [
        { text: "Crystal Clear: Cascading alignment metrics drive daily focus.", score: 25 },
        { text: "Partially Aligned: Core goals are understood, but nuances get lost.", score: 15 },
        { text: "Fragmented: Silos operate with conflicting tactical priorities.", score: 5 },
      ]
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [completed, setCompleted] = useState(false);

  const handleSelectOption = (score) => {
    const nextAnswers = [...answers, score];
    setAnswers(nextAnswers);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCompleted(true);
    }
  };

  const totalScore = answers.reduce((a, b) => a + b, 0);

  const getTierDetails = (score) => {
    if (score >= 85) {
      return {
        title: "Visionary Executive (Apex Clarity)",
        color: "text-secondary",
        border: "border-secondary",
        bg: "bg-secondary/10",
        desc: "Your strategic apparatus is operating at high precision. Recommended focus: 1-on-1 Legacy Coaching & Global Capital Strategy.",
      };
    } else if (score >= 60) {
      return {
        title: "High-Potential Commander",
        color: "text-tertiary",
        border: "border-tertiary",
        bg: "bg-tertiary/10",
        desc: "Solid operational foundation with untapped strategic leverage. Recommended focus: Blindspot Mitigation & Team Alignment Workshops.",
      };
    } else {
      return {
        title: "Mandate Transformation Candidate",
        color: "text-amber-400",
        border: "border-amber-400/40",
        bg: "bg-amber-400/10",
        desc: "High friction in decision velocity and team alignment. Recommended focus: Intensive Strategic Advisory & Systemic Architecture.",
      };
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setCompleted(false);
  };

  return (
    <section class="py-20 px-6 lg:px-12 max-w-container-max mx-auto">
      <div class="glass-panel rounded-3xl diffuse-shadow p-8 lg:p-14 relative overflow-hidden">
        {/* Glow ambient background */}
        <div class="absolute -top-32 -right-32 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full pointer-events-none" />

        <div class="max-w-3xl mx-auto">
          {!completed ? (
            <div>
              {/* Header */}
              <div class="mb-8 text-center">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-xs font-label uppercase tracking-widest mb-3">
                  <Award class="w-3.5 h-3.5" />
                  <span>Executive Diagnostic</span>
                </div>
                <h2 class="font-serif text-3xl md:text-4xl font-bold text-on-surface">
                  Leadership Velocity Assessment
                </h2>
                <p class="font-sans text-sm text-on-surface-variant mt-2">
                  Evaluate your organization's clarity, decision speed, and strategic alignment in 4 key dimensions.
                </p>

                {/* Progress Bar */}
                <div class="w-full bg-surface-container-high h-1.5 rounded-full mt-6 overflow-hidden">
                  <div 
                    class="bg-gradient-to-r from-secondary to-tertiary h-full transition-all duration-500 rounded-full"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  />
                </div>
                <div class="text-right text-xs font-label text-secondary mt-2">
                  Question {currentQuestion + 1} of {questions.length}
                </div>
              </div>

              {/* Question Card */}
              <div class="space-y-6">
                <h3 class="font-serif text-xl md:text-2xl text-on-surface text-center font-semibold leading-relaxed">
                  {questions[currentQuestion].question}
                </h3>

                <div class="grid grid-cols-1 gap-4 pt-4">
                  {questions[currentQuestion].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(option.score)}
                      class="glass-card glass-card-hover p-5 rounded-2xl text-left border border-outline/20 flex items-start gap-4 group"
                    >
                      <div class="w-8 h-8 rounded-full bg-surface-container-high border border-outline/30 flex items-center justify-center text-xs font-label text-secondary font-semibold group-hover:border-secondary transition-colors flex-shrink-0 mt-0.5">
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <div class="flex-1 text-sm font-sans text-on-surface group-hover:text-secondary transition-colors leading-relaxed">
                        {option.text}
                      </div>
                      <ChevronRight class="w-5 h-5 text-on-surface-variant/40 group-hover:text-secondary group-hover:translate-x-1 transition-all flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Results Screen */
            <div class="text-center space-y-6 animate-in fade-in duration-500">
              <div class="w-20 h-20 rounded-full bg-secondary/15 border border-secondary/40 flex items-center justify-center mx-auto text-secondary shadow-gold-glow">
                <Shield class="w-10 h-10" />
              </div>

              <div>
                <div class="font-label text-xs uppercase tracking-widest text-secondary font-semibold">Diagnostic Result</div>
                <h3 class="font-serif text-4xl font-bold text-on-surface mt-1">
                  Readiness Score: <span class="text-secondary">{totalScore}%</span>
                </h3>
              </div>

              {(() => {
                const tier = getTierDetails(totalScore);
                return (
                  <div class={`p-6 rounded-2xl border ${tier.border} ${tier.bg} text-left space-y-3`}>
                    <div class="flex items-center justify-between">
                      <span class={`font-serif font-bold text-xl ${tier.color}`}>{tier.title}</span>
                      <span class="font-label text-xs text-on-surface-variant">Validated Diagnostic</span>
                    </div>
                    <p class="text-sm font-sans text-on-surface-variant leading-relaxed">
                      {tier.desc}
                    </p>
                  </div>
                );
              })()}

              <div class="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => openBookingModal()}
                  class="glass-btn-primary px-8 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2"
                >
                  <Sparkles class="w-4 h-4 text-secondary" />
                  <span>Discuss Results with Marcus Aurelius</span>
                </button>
                <button
                  onClick={resetQuiz}
                  class="border border-outline/40 hover:border-secondary/40 px-6 py-3.5 rounded-xl text-sm text-on-surface font-medium flex items-center justify-center gap-2 bg-surface-container/30"
                >
                  <RefreshCw class="w-4 h-4 text-on-surface-variant" />
                  <span>Retake Assessment</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
