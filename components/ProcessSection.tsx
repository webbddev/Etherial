'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  deliverable: string;
  description: string;
  focusPoints: string[];
}

const stages: ProcessStage[] = [
  {
    step: '01',
    title: 'Site & Solar Reading',
    duration: 'Weeks 01–03',
    deliverable: 'Heliodon & Acoustic Brief',
    description:
      'Every commission begins on site—measuring horizon lines, seasonal solar angles, prevailing wind corridors, and surrounding acoustic stillness.',
    focusPoints: [
      'Annual solar path mapping and glare elimination',
      'Topographic survey and sightline compression',
      'Local quarry and regional timber provenance audit',
    ],
  },
  {
    step: '02',
    title: 'Material & Scale Modeling',
    duration: 'Weeks 04–08',
    deliverable: '1:20 Timber & Plaster Models',
    description:
      'Rather than relying purely on sterile digital renders, we cast physical plaster, concrete, and oak studies to test how natural light behaves across real grain.',
    focusPoints: [
      'Full-scale mortar and stone surface mockups',
      'Aperture thickness and shadow-edge calibration',
      'Tactile hardware and threshold joinery prototypes',
    ],
  },
  {
    step: '03',
    title: 'Kinetic Detailing',
    duration: 'Weeks 09–14',
    deliverable: 'Structural & Envelope Drawings',
    description:
      'We engineer concealed steel cantilevers, counterbalanced pivot doors, and acoustic wall assemblies so heavy structural mass appears weightless.',
    focusPoints: [
      'Thermal-bridge-free recessed glazing frames',
      'Custom bronze and anodized aluminum pivot mechanisms',
      'Precision tolerance coordination with fabricators',
    ],
  },
  {
    step: '04',
    title: 'Site Realization',
    duration: 'Months 04–14',
    deliverable: 'Handcrafted Completion',
    description:
      'Direct studio supervision alongside master masons and joiners ensures every joint, reveal, and shadow gap holds true to the initial drawing.',
    focusPoints: [
      'On-site concrete formwork inspection',
      'Evening lighting and dimming scene tuning',
      'Archival monograph documentation upon handover',
    ],
  },
];

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeStage = stages[activeIndex];

  return (
    <section
      id="process"
      className="bg-[#F5F3EE] text-[#111113] py-24 md:py-32 px-6 lg:px-12 border-t border-black/10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-4 border-b border-black/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs tabular-nums tracking-wider text-[#111113]/55">
              04. Methodology
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl text-balance">
              From First Shadow to Built Form
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#111113]/70">
            Select a stage to inspect how each commission progresses from raw
            topography to finished architectural space.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Interactive Stage List */}
          <div
            role="tablist"
            aria-label="Architectural design stages"
            className="flex flex-col divide-y divide-black/10 border-y border-black/10 lg:col-span-5"
          >
            {stages.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex min-h-[72px] w-full items-center justify-between gap-4 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338]"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors ${
                        isSelected
                          ? 'text-[#D95338] font-semibold'
                          : 'text-[#111113]/45'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div>
                      <span
                        className={`block font-display text-xl font-semibold tracking-tight transition-colors sm:text-2xl ${
                          isSelected
                            ? 'text-[#111113]'
                            : 'text-[#111113]/60 group-hover:text-[#111113]'
                        }`}
                      >
                        {stage.title}
                      </span>
                      <span className="mt-0.5 block font-mono text-xs tabular-nums text-[#111113]/50">
                        {stage.duration}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'translate-x-1 text-[#D95338]'
                        : 'text-[#111113]/30 group-hover:text-[#111113]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Animated Stage Detail Panel */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-black/10 bg-[#ECE9E2] p-8 sm:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.step}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-5 text-xs text-[#111113]/65">
                    <span className="font-mono tabular-nums">
                      Stage {activeStage.step} · {activeStage.duration}
                    </span>
                    <span className="font-medium text-[#D95338]">
                      {activeStage.deliverable}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-3xl font-bold tracking-tight text-[#111113] sm:text-4xl">
                    {activeStage.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-relaxed text-[#111113]/75 max-w-2xl">
                    {activeStage.description}
                  </p>

                  <div className="mt-8 border-t border-black/10 pt-6">
                    <p className="mb-4 text-xs font-semibold tracking-wide text-[#111113]/60">
                      Key Deliverables &amp; Focus
                    </p>
                    <ul className="space-y-3">
                      {activeStage.focusPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-[#111113]/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D95338]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
