'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { ArrowRight, Compass, Layers, Sun } from 'lucide-react';
import studioImg from '@/src/assets/images/studio_atelier_space_1796084345874.jpg';

const pillars = [
  {
    id: 'light',
    icon: Sun,
    title: 'Natural Light Calibration',
    subtitle: 'Daylight as primary structural material',
    detail:
      'Every opening is angled to solar azimuth data so rooms shift smoothly in atmosphere from early dawn to dusk without artificial glare.',
  },
  {
    id: 'material',
    icon: Layers,
    title: 'Raw Material Honesty',
    subtitle: 'Unpainted stone, cast concrete, and aged oak',
    detail:
      'Surfaces are left untreated to record weather, touch, and time—creating spaces that gain quiet character over decades.',
  },
  {
    id: 'motion',
    icon: Compass,
    title: 'Choreographed Thresholds',
    subtitle: 'Compression before sudden expanse',
    detail:
      'Entry passages compress sightlines deliberately before opening into full-height volumes, turning movement through architecture into cinema.',
  },
];

const studioMetrics = [
  { value: '18', label: 'Completed Pavilions', context: 'Across Europe & Japan' },
  { value: '42', label: 'Architectural Honors', context: '2014–2026 Exhibitions' },
  { value: '12 yrs', label: 'Material Research', context: 'Low-carbon stone & timber' },
  { value: '100%', label: 'Daylight Autonomy', context: 'Passive solar orientation' },
];

export default function ContentSection() {
  const [activePillar, setActivePillar] = useState<string>('light');
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="philosophy"
      className="bg-[#0D0D10] text-[#F5F3EE] py-24 md:py-32 px-6 lg:px-12 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Balanced 2-Column Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          {/* Left Column: Studio Narrative + Interactive Pillars */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="mb-3 font-mono text-xs tabular-nums tracking-wider text-[#D95338]">
                03. Studio Philosophy
              </p>
              <h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl text-balance">
                Crafting Quiet Spatial Poetry
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#F5F3EE]/70">
                Founded between Zurich and Kyoto, our practice treats digital
                interfaces and physical structures with the same rigor:
                restrained geometry, tactile permanence, and effortless motion.
              </p>
            </div>

            {/* Interactive Studio Pillars */}
            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {pillars.map((pillar) => {
                const isSelected = activePillar === pillar.id;
                const Icon = pillar.icon;

                return (
                  <div key={pillar.id}>
                    <button
                      type="button"
                      onClick={() => setActivePillar(pillar.id)}
                      aria-expanded={isSelected}
                      className="flex w-full min-h-[60px] items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#D95338] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338]"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                            isSelected
                              ? 'border-[#D95338] bg-[#D95338] text-white'
                              : 'border-white/15 bg-white/[0.03] text-[#F5F3EE]/70'
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-semibold tracking-tight text-[#F5F3EE]">
                            {pillar.title}
                          </h3>
                          <p className="text-xs text-[#F5F3EE]/55">
                            {pillar.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isSelected
                            ? 'rotate-90 text-[#D95338]'
                            : 'text-[#F5F3EE]/40'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, y: -4 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, y: -4 }
                          }
                          transition={{ duration: 0.18 }}
                          className="pb-5 pl-14 pr-4 text-sm leading-relaxed text-[#F5F3EE]/75"
                        >
                          {pillar.detail}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Full-height Studio Photograph */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
              <Image
                src={studioImg}
                alt="Minimalist architecture studio with raw plaster walls, dark oak worktable, and architectural scale models"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-mono text-xs tabular-nums text-[#F5F3EE]/70">
                  Atelier North Wing · Daylight Model Workshop
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Quantitative Proof Strip */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-10 lg:grid-cols-4">
          {studioMetrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-display text-3xl font-bold tracking-tight text-[#F5F3EE] tabular-nums sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F5F3EE]/85">
                {metric.label}
              </p>
              <p className="mt-0.5 text-xs text-[#F5F3EE]/50">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
