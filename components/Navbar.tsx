'use client';

import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Overview', href: '#hero', index: '01' },
  { label: 'Expansion', href: '#expansion', index: '02' },
  { label: 'Works', href: '#works', index: '03' },
  { label: 'Philosophy', href: '#philosophy', index: '04' },
  { label: 'Process', href: '#process', index: '05' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 48;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  });

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 transition-colors duration-200 ${
          isScrolled || isOpen
            ? 'bg-[#08080A]/90 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-12">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="font-display text-lg font-bold tracking-tight text-[#F5F3EE] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338] rounded-sm"
          >
            Ethereal
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="group relative py-1 text-sm font-medium text-[#F5F3EE]/75 hover:text-[#F5F3EE] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338] rounded-sm"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#D95338] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#inquiry"
              onClick={(e) => handleLinkClick(e, '#inquiry')}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#F5F3EE] px-5 py-2 text-xs font-semibold text-[#08080A] hover:bg-[#D95338] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080A]"
            >
              <span>Inquire</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F3EE] hover:border-white/30 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.span
                    key="close-icon"
                    initial={prefersReducedMotion ? false : { opacity: 0, rotate: -45, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: 45, scale: 0.8 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center justify-center"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu-icon"
                    initial={prefersReducedMotion ? false : { opacity: 0, rotate: 45, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: -45, scale: 0.8 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center justify-center"
                  >
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -32 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -20 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#08080A] px-6 pt-24 pb-8 md:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col">
              {navLinks.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, x: -18 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, x: -10 }
                  }
                  transition={{
                    duration: 0.42,
                    delay: prefersReducedMotion ? 0 : 0.14 + idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex min-h-[56px] items-center justify-between border-b border-white/10 py-4 text-[#F5F3EE] active:text-[#D95338] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95338]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs tabular-nums text-[#F5F3EE]/45">
                      {item.index}
                    </span>
                    <span className="font-display text-3xl font-semibold tracking-tight group-hover:text-[#D95338] transition-colors">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#F5F3EE]/40 group-hover:text-[#D95338] transition-colors"
                    aria-hidden="true"
                  />
                </motion.a>
              ))}

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{
                  duration: 0.42,
                  delay: prefersReducedMotion ? 0 : 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8"
              >
                <a
                  href="#inquiry"
                  onClick={(e) => handleLinkClick(e, '#inquiry')}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#D95338] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#c5462c] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Start Inquiry</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </motion.div>
            </nav>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.42, delay: prefersReducedMotion ? 0 : 0.55 }}
              className="mt-10 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#F5F3EE]/55"
            >
              <span>Zurich · Kyoto · London</span>
              <span className="font-mono tabular-nums">studio@ethereal.space</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
