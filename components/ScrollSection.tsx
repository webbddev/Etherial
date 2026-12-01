'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'motion/react';
import Image from 'next/image';
import scrollMonolithImg from '@/src/assets/images/scroll_expansion_monolith_1796084344172.jpg';

const phases = [
  { label: 'Aperture', start: 0, end: 0.35 },
  { label: 'Full Bleed', start: 0.35, end: 0.7 },
  { label: 'Stillness', start: 0.7, end: 1 },
];

export default function ScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // GPU-composited properties only (transform & opacity) for smooth 60fps on low-end devices.
  // 0.00 -> 0.52: Centered frame scales smoothly until it covers 100% of the viewport.
  // 0.52 -> 1.00: Fullscreen frame holds while editorial narrative reveals before next section scrolls in.
  const scale = useTransform(
    scrollYProgress,
    [0, 0.52],
    prefersReducedMotion ? [1, 1] : [0.62, 1]
  );

  // Inner image subtle counter-scale for cinematic depth without triggering layout/paint
  const innerImageScale = useTransform(
    scrollYProgress,
    [0, 0.52, 1],
    prefersReducedMotion ? [1, 1, 1] : [1.14, 1.04, 1]
  );

  // Scrim opacity adjusts cleanly so text stays legible across luminance shifts
  const scrimOpacity = useTransform(scrollYProgress, [0, 0.52, 1], [0.55, 0.38, 0.62]);

  // Phase 1 caption (appears during expansion, fades out right as full bleed locks)
  const expandLabelOpacity = useTransform(
    scrollYProgress,
    [0.06, 0.24, 0.46],
    prefersReducedMotion ? [0, 0, 0] : [0, 1, 0]
  );
  const expandLabelY = useTransform(
    scrollYProgress,
    [0.06, 0.46],
    prefersReducedMotion ? [0, 0] : [20, -20]
  );

  // Phase 2 full-screen editorial statement (appears once image covers the whole viewport)
  const fullBleedOpacity = useTransform(
    scrollYProgress,
    [0.52, 0.66, 0.9, 1],
    prefersReducedMotion ? [1, 1, 1, 1] : [0, 1, 1, 0.85]
  );
  const fullBleedY = useTransform(
    scrollYProgress,
    [0.52, 0.68],
    prefersReducedMotion ? [0, 0] : [28, 0]
  );

  return (
    <section
      id="expansion"
      ref={containerRef}
      aria-label="Scroll-triggered architectural expansion"
      className="relative h-[320vh] bg-[#08080A]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Hardware-accelerated expanding viewport wrapper */}
        <motion.div
          style={{ scale }}
          className="relative h-full w-full overflow-hidden bg-zinc-900 will-change-transform"
        >
          <motion.div
            style={{ scale: innerImageScale }}
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src={scrollMonolithImg}
              alt="Monumental concrete atrium with circular oculus skylight casting warm golden sunlight"
              fill
              priority
              sizes="100vw"
              placeholder="blur"
              className="object-cover"
            />
          </motion.div>

          {/* Measured contrast scrim for WCAG AA text legibility */}
          <motion.div
            style={{ opacity: scrimOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/55"
          />

          {/* Phase 1: Expanding Aperture Heading */}
          <motion.div
            style={{ opacity: expandLabelOpacity, y: expandLabelY }}
            className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center will-change-transform"
          >
            <p className="mb-3 font-mono text-xs tracking-widest text-[#F5F3EE]/80 uppercase">
              01. Spatial Expansion
            </p>
            <h2 className="font-display text-5xl font-bold tracking-tight text-[#F5F3EE] sm:text-7xl md:text-8xl">
              Into the Atrium
            </h2>
          </motion.div>

          {/* Phase 2: Full-Viewport Statement (visible after covering 100% of screen) */}
          <motion.div
            style={{ opacity: fullBleedOpacity, y: fullBleedY }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1440px] flex-col gap-4 px-6 pb-14 md:flex-row md:items-end md:justify-between lg:px-12 will-change-transform"
          >
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-xs tabular-nums tracking-wider text-[#D95338]">
                Oculus Study · Kyoto Monograph
              </p>
              <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#F5F3EE] sm:text-5xl text-balance">
                Space expands until geometry becomes the horizon.
              </h3>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#F5F3EE]/75">
              <span>Cast Concrete</span>
              <span aria-hidden="true">·</span>
              <span>Natural Zenith Light</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">18.4m Span</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Minimal Right-Edge Progress Track (purely transform-based) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 md:flex lg:right-8"
        >
          {phases.map((phase) => (
            <ProgressSegment
              key={phase.label}
              start={phase.start}
              end={phase.end}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgressSegment({
  start,
  end,
  progress,
}: {
  start: number;
  end: number;
  progress: MotionValue<number>;
}) {
  const scaleY = useTransform(progress, [start, end], [0, 1]);

  return (
    <div className="relative h-9 w-[2px] overflow-hidden rounded-full bg-white/20">
      <motion.div
        style={{ scaleY }}
        className="h-full w-full origin-top bg-[#D95338] will-change-transform"
      />
    </div>
  );
}
