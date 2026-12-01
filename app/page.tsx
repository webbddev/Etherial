import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ScrollSection from '@/components/ScrollSection';
import SelectedWorks from '@/components/SelectedWorks';
import ContentSection from '@/components/ContentSection';
import ProcessSection from '@/components/ProcessSection';
import InquirySection from '@/components/InquirySection';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#08080A]">
      <Navbar />

      <main>
        <Hero />
        <ScrollSection />
        <SelectedWorks />
        <ContentSection />
        <ProcessSection />
        <InquirySection />
      </main>

      <footer className="border-t border-white/10 bg-[#08080A] px-6 py-14 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <span className="font-display text-xl font-bold tracking-tight text-[#F5F3EE]">
              Ethereal
            </span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <span className="text-xs text-[#F5F3EE]/55">
              Zurich · Kyoto · London
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-6 text-xs font-medium text-[#F5F3EE]/60"
          >
            <a
              href="#hero"
              className="hover:text-[#F5F3EE] transition-colors whitespace-nowrap"
            >
              Overview
            </a>
            <a
              href="#expansion"
              className="hover:text-[#F5F3EE] transition-colors whitespace-nowrap"
            >
              Expansion
            </a>
            <a
              href="#works"
              className="hover:text-[#F5F3EE] transition-colors whitespace-nowrap"
            >
              Selected Works
            </a>
            <a
              href="#philosophy"
              className="hover:text-[#F5F3EE] transition-colors whitespace-nowrap"
            >
              Philosophy
            </a>
            <a
              href="#process"
              className="hover:text-[#F5F3EE] transition-colors whitespace-nowrap"
            >
              Process
            </a>
          </nav>

          <p className="text-xs text-[#F5F3EE]/45">
            © 2026 Ethereal Studio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
