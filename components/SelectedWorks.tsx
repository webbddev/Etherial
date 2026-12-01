'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import Image, { type StaticImageData } from 'next/image';
import { ArrowUpRight, X } from 'lucide-react';
import pavilionImg from '@/src/assets/images/work_kinetic_pavilion_1796084344288.jpg';
import monochromeImg from '@/src/assets/images/work_monochrome_form_1796084345381.jpg';
import opticsImg from '@/src/assets/images/work_optics_study_1796084345418.jpg';

type WorkCategory = 'All' | 'Architecture' | 'Spatial Light' | 'Objects';

interface WorkItem {
  id: string;
  title: string;
  category: Exclude<WorkCategory, 'All'>;
  location: string;
  year: string;
  dimensions: string;
  materials: string;
  summary: string;
  image?: StaticImageData;
  alt?: string;
  featured?: boolean;
}

const works: WorkItem[] = [
  {
    id: 'lake-pavilion',
    title: 'Lakefront Cantilever Pavilion',
    category: 'Architecture',
    location: 'Lake Zug, Switzerland',
    year: '2026',
    dimensions: '420 m² · 14m Span',
    materials: 'Honed Travertine · Blackened Steel',
    summary:
      'A horizontal residence suspended lightly over still water, tuned to capture twilight reflections and diffuse morning mist through floor-to-ceiling low-iron glazing.',
    image: pavilionImg,
    alt: 'Minimalist cantilevered travertine and dark steel pavilion reflecting in calm water at twilight',
    featured: true,
  },
  {
    id: 'vaulted-chiaroscuro',
    title: 'Vaulted Limestone Sanctuary',
    category: 'Spatial Light',
    location: 'Val d’Orcia, Italy',
    year: '2025',
    dimensions: '280 m² · 9.2m Vault',
    materials: 'Lime Plaster · Cut Sandstone',
    summary:
      'Restored vaulted gallery carved from local stone where a single slatted aperture projects shifting geometric shadows across the floor from dawn until dusk.',
    image: monochromeImg,
    alt: 'Sculptural curved stone arches with sharp diagonal sunlight shadows in a gallery',
  },
  {
    id: 'prism-instrument',
    title: 'Refractive Optical Block No. 04',
    category: 'Objects',
    location: 'Kyoto Studio',
    year: '2026',
    dimensions: '180 × 120 × 90 mm',
    materials: 'Smoked Borosilicate · Anodized Alloy',
    summary:
      'Machined optical glass prisms paired with knurled dark aluminum mounts, engineered as tactile desk instruments for studying light refraction.',
    image: opticsImg,
    alt: 'Precision-machined black anodized aluminum and smoked optical glass prisms on dark slate',
  },
  {
    id: 'elevation-study',
    title: 'North Facade Section Study',
    category: 'Architecture',
    location: 'Basel Archive',
    year: '2025',
    dimensions: 'Scale 1:50 · Drawing No. 12',
    materials: 'Architectural Monograph · Ink on Cotton',
    summary:
      'Proportional section study balancing cantilevered mass against narrow vertical clerestory openings to eliminate direct glare inside exhibition rooms.',
  },
];

const categories: WorkCategory[] = [
  'All',
  'Architecture',
  'Spatial Light',
  'Objects',
];

export default function SelectedWorks() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredWorks =
    activeCategory === 'All'
      ? works
      : works.filter((w) => w.category === activeCategory);

  useEffect(() => {
    if (!selectedWork) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedWork(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [selectedWork]);

  return (
    <section
      id="works"
      className="bg-[#F5F3EE] text-[#111113] py-24 md:py-32 px-6 lg:px-12 border-t border-black/10"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header + Working Filter Controls */}
        <div className="flex flex-col gap-8 border-b border-black/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs tabular-nums tracking-wider text-[#111113]/55">
              02. Selected Works
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#111113] sm:text-6xl text-balance">
              Built Forms &amp; Light Studies
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter selected works by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-black/[0.05] p-1"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#111113]/70 hover:text-[#111113]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="worksFilterIndicator"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-lg bg-[#111113]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12"
        >
          {filteredWorks.map((work, index) => {
            const isHeroTile =
              activeCategory === 'All' && index === 0 ? true : false;
            const colSpanClass = isHeroTile
              ? 'md:col-span-2 lg:col-span-8'
              : index === 1 && activeCategory === 'All'
                ? 'lg:col-span-4'
                : 'lg:col-span-6';

            return (
              <motion.article
                key={work.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col justify-between ${colSpanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedWork(work)}
                  className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338] rounded-2xl"
                >
                  {/* Visual Container */}
                  <div
                    className={`relative w-full overflow-hidden rounded-2xl border border-black/10 bg-[#EAE6DF] ${
                      isHeroTile ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    {work.image ? (
                      <Image
                        src={work.image}
                        alt={work.alt || work.title}
                        fill
                        sizes={
                          isHeroTile
                            ? '(max-width: 1024px) 100vw, 66vw'
                            : '(max-width: 1024px) 100vw, 50vw'
                        }
                        placeholder="blur"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      /* Custom Architectural Section Blueprint SVG Visual */
                      <div className="flex h-full w-full flex-col justify-between bg-[#141417] p-8 text-[#F5F3EE]">
                        <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#F5F3EE]/55">
                          <span>Section A-A · Elevation</span>
                          <span>1 : 50</span>
                        </div>
                        <svg
                          viewBox="0 0 400 180"
                          className="my-auto w-full text-[#F5F3EE]/85"
                          fill="none"
                          aria-hidden="true"
                        >
                          <line
                            x1="20"
                            y1="150"
                            x2="380"
                            y2="150"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeOpacity="0.35"
                          />
                          <rect
                            x="60"
                            y="65"
                            width="260"
                            height="85"
                            stroke="currentColor"
                            strokeWidth="1.25"
                          />
                          <rect
                            x="40"
                            y="45"
                            width="300"
                            height="20"
                            stroke="#D95338"
                            strokeWidth="1.5"
                          />
                          <line
                            x1="150"
                            y1="65"
                            x2="150"
                            y2="150"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="4 4"
                          />
                          <line
                            x1="245"
                            y1="65"
                            x2="245"
                            y2="150"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeOpacity="0.45"
                          />
                          <circle
                            cx="198"
                            cy="55"
                            r="4"
                            fill="#D95338"
                          />
                        </svg>
                        <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#F5F3EE]/60">
                          <span>Clerestory Light Datum</span>
                          <span className="font-mono tabular-nums">+4.80m</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Clean Metadata & Title (Zero Pill Enclosures) */}
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs text-[#111113]/60">
                        <span>{work.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{work.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{work.year}</span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111113] group-hover:text-[#D95338] transition-colors">
                        {work.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#111113]/70">
                        {work.summary}
                      </p>
                    </div>

                    <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#111113] group-hover:border-[#D95338] group-hover:bg-[#D95338] group-hover:text-white transition-colors">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Detail Modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedWork.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedWork(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] text-[#F5F3EE] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Close project detail"
                className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white border border-white/15 hover:bg-[#D95338] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {selectedWork.image && (
                <div className="relative aspect-[16/9] w-full bg-zinc-900">
                  <Image
                    src={selectedWork.image}
                    alt={selectedWork.alt || selectedWork.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="p-6 sm:p-10">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#F5F3EE]/60">
                  <span>{selectedWork.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedWork.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedWork.year}</span>
                </div>

                <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {selectedWork.title}
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-[#F5F3EE]/75">
                  {selectedWork.summary}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-[#F5F3EE]/50">Dimensions &amp; Scale</p>
                    <p className="mt-1 font-mono text-sm tabular-nums text-[#F5F3EE]">
                      {selectedWork.dimensions}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#F5F3EE]/50">Primary Materials</p>
                    <p className="mt-1 text-sm text-[#F5F3EE]">
                      {selectedWork.materials}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
