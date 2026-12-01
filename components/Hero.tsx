'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#08080A] px-6 pt-28 pb-10 lg:px-12"
    >
      {/* Subtle Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] px-6 lg:px-12"
      >
        <div className="grid h-full grid-cols-2 md:grid-cols-4 border-x border-white/[0.06]">
          <div className="border-r border-white/[0.06]" />
          <div className="hidden md:block border-r border-white/[0.06]" />
          <div className="hidden md:block border-r border-white/[0.06]" />
          <div />
        </div>
      </div>

      {/* Top Editorial Lead-In */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] pt-6 md:pt-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-wide text-[#F5F3EE]/60"
        >
          <span>Spatial Architecture</span>
          <span aria-hidden="true">·</span>
          <span>Kinetic Light Studies</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">Zurich &amp; Kyoto</span>
        </motion.div>
      </div>

      {/* Center Display Headline — Materializes out of nowhere on initial load */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] py-12">
        <h1 className="flex flex-col items-start select-none">
          <motion.span
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 1.18, filter: 'blur(28px)' }
            }
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{
              duration: 1.15,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.12,
            }}
            className="block font-display text-[clamp(4.25rem,15.5vw,13.25rem)] font-bold leading-[0.86] tracking-[-0.045em] text-[#F5F3EE] will-change-transform"
          >
            Ethereal
          </motion.span>
          <motion.span
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.88, filter: 'blur(24px)' }
            }
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{
              duration: 1.25,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.28,
            }}
            className="block self-end font-display text-[clamp(4.25rem,15.5vw,13.25rem)] font-bold leading-[0.86] tracking-[-0.045em] text-transparent will-change-transform"
            style={{ WebkitTextStroke: '1.5px rgba(245, 243, 238, 0.42)' }}
          >
            Presence
          </motion.span>
        </h1>
      </div>

      {/* Bottom Editorial Row & Primary Action */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] border-t border-white/10 pt-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md text-[15px] leading-relaxed text-[#F5F3EE]/70"
          >
            An architectural study in proportion, silence, and movement—where
            monolithic surfaces open effortlessly to frame the sky.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={() => handleScrollTo('#expansion')}
              className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#D95338] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c5462c] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Enter the Pavilion</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => handleScrollTo('#works')}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#F5F3EE]/75 hover:text-[#F5F3EE] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338] rounded-sm"
            >
              <span>Selected Works</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
