'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, RotateCcw } from 'lucide-react';

const disciplines = [
  'Private Pavilion',
  'Gallery & Cultural',
  'Spatial Installation',
  'Object Commission',
] as const;

type Discipline = (typeof disciplines)[number];

export default function InquirySection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] =
    useState<Discipline>('Private Pavilion');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and project brief.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError(null);
    setSubmitted(false);
  };

  return (
    <section
      id="inquiry"
      className="bg-[#08080A] text-[#F5F3EE] py-24 md:py-32 px-6 lg:px-12 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Invitation & Studio Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="mb-3 font-mono text-xs tabular-nums tracking-wider text-[#D95338]">
                05. Commission Inquiry
              </p>
              <h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl text-balance">
                Begin a New Spatial Dialogue
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#F5F3EE]/70">
                We accept four residential and cultural commissions each year.
                Share your site location, approximate timeline, and spatial
                ambitions below.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <p className="text-xs text-[#F5F3EE]/50">Zurich Studio</p>
                <p className="mt-1 text-sm text-[#F5F3EE]">
                  Limmatquai 94, 8001 Zürich
                </p>
              </div>
              <div>
                <p className="text-xs text-[#F5F3EE]/50">Kyoto Atelier</p>
                <p className="mt-1 text-sm text-[#F5F3EE]">
                  Nakagyo Ward, Kyoto 604
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted-state"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-start py-6"
                  >
                    <CheckCircle2
                      className="h-10 w-10 text-[#D95338]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
                      Inquiry Brief Recorded
                    </h3>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F5F3EE]/75">
                      Thank you, {name}. Your {selectedDiscipline.toLowerCase()} brief
                      has been formatted for our Zurich &amp; Kyoto partners. We
                      respond to new commissions within three business days.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-[#F5F3EE] hover:border-white/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Submit Another Brief</span>
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="inquiry-form"
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div>
                      <span className="block text-xs font-medium text-[#F5F3EE]/70 mb-3">
                        Project Discipline
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {disciplines.map((item) => {
                          const isSelected = selectedDiscipline === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setSelectedDiscipline(item)}
                              aria-pressed={isSelected}
                              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338] ${
                                isSelected
                                  ? 'bg-[#D95338] text-white'
                                  : 'bg-white/[0.05] text-[#F5F3EE]/75 hover:bg-white/[0.1] hover:text-white'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-medium text-[#F5F3EE]/70 mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Elena Vance"
                          className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#08080A] px-4 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#F5F3EE]/30 focus:border-[#D95338] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs font-medium text-[#F5F3EE]/70 mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="elena@studio.ch"
                          className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#08080A] px-4 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#F5F3EE]/30 focus:border-[#D95338] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-brief"
                        className="block text-xs font-medium text-[#F5F3EE]/70 mb-2"
                      >
                        Site &amp; Project Brief
                      </label>
                      <textarea
                        id="inquiry-brief"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Describe location, spatial scale, and desired season of completion..."
                        className="w-full rounded-xl border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#F5F3EE]/30 focus:border-[#D95338] focus:outline-none resize-none"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="text-xs font-medium text-[#FF7A63]"
                      >
                        {error}
                      </p>
                    )}

                    <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-xs text-[#F5F3EE]/50">
                        Direct studio review · No automated brokers
                      </span>
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#F5F3EE] px-7 py-3 text-sm font-semibold text-[#08080A] hover:bg-[#D95338] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338]"
                      >
                        <span>Send Brief</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
