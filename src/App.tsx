/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArsenalSection } from './components/ArsenalSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SectionRail } from './components/SectionRail';
import { ProjectItem } from './data/portfolioData';
import {
  SECTION_SLIDES,
  computeScrollProgress,
  getActiveSlideFromScroll,
  getNextSlideIndex,
  resolveSlideIndexFromTarget,
  shouldIgnoreKeyboardNavigation,
} from './utils/sectionSync';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [activeSubTarget, setActiveSubTarget] = useState<'arsenal' | 'contact' | null>(null);
  const [arsenalHighlighted, setArsenalHighlighted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const scrollerRef = useRef<HTMLElement | null>(null);
  const spotlightTimerRef = useRef<number | null>(null);
  const pendingNavRef = useRef<{
    targetIndex: number;
    subTarget: 'arsenal' | 'contact' | null;
    expiresAt: number;
  } | null>(null);

  const getSlideElements = useCallback((): HTMLElement[] => {
    const scroller = scrollerRef.current;
    if (!scroller) return [];
    return Array.from(scroller.querySelectorAll<HTMLElement>('[data-slide-index]'));
  }, []);

  const scrollToSlideIndex = useCallback(
    (index: number, subTarget?: 'arsenal' | 'contact' | null) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const clampedIndex = Math.min(SECTION_SLIDES.length - 1, Math.max(0, index));
      const slides = getSlideElements();
      const targetSlide = slides[clampedIndex];
      if (!targetSlide) return;

      const resolvedSub = clampedIndex === 3 ? (subTarget ?? 'contact') : null;
      pendingNavRef.current = {
        targetIndex: clampedIndex,
        subTarget: resolvedSub,
        expiresAt: Date.now() + 900,
      };

      const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
      if (isMobile && subTarget === 'contact') {
        const contactEl = scroller.querySelector<HTMLElement>('#contact');
        if (contactEl) {
          scroller.scrollTo({ top: contactEl.offsetTop, behavior: 'smooth' });
          setActiveSlideIndex(clampedIndex);
          setActiveSubTarget('contact');
          return;
        }
      }

      scroller.scrollTo({
        top: targetSlide.offsetTop,
        behavior: 'smooth',
      });

      setActiveSlideIndex(clampedIndex);
      setActiveSubTarget(resolvedSub);
      if (clampedIndex === 3 && resolvedSub === 'arsenal') {
        setArsenalHighlighted(true);
        if (spotlightTimerRef.current) window.clearTimeout(spotlightTimerRef.current);
        spotlightTimerRef.current = window.setTimeout(() => {
          setArsenalHighlighted(false);
        }, 700);
      }
    },
    [getSlideElements]
  );

  const handleNavigate = useCallback(
    (targetId: string) => {
      const normalized = targetId.replace(/^#/, '').toLowerCase();
      const index = resolveSlideIndexFromTarget(normalized);
      const subTarget: 'arsenal' | 'contact' | null =
        normalized === 'arsenal' ? 'arsenal' : normalized === 'contact' ? 'contact' : null;
      scrollToSlideIndex(index, subTarget);
    },
    [scrollToSlideIndex]
  );

  const handleStep = useCallback(
    (direction: 'prev' | 'next') => {
      const nextIndex = getNextSlideIndex(activeSlideIndex, direction, SECTION_SLIDES.length);
      scrollToSlideIndex(nextIndex);
    },
    [activeSlideIndex, scrollToSlideIndex]
  );

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let rafId: number | null = null;

    const syncFromScroll = () => {
      rafId = null;
      const slides = getSlideElements();
      const offsets = slides.map((el) => el.offsetTop);
      const nextActive = getActiveSlideFromScroll(
        scroller.scrollTop,
        offsets,
        scroller.clientHeight
      );
      const nextProgress = computeScrollProgress(
        scroller.scrollTop,
        scroller.scrollHeight,
        scroller.clientHeight
      );

      setScrollProgress(nextProgress);

      const pending = pendingNavRef.current;
      if (pending) {
        if (nextActive === pending.targetIndex) {
          setActiveSlideIndex(pending.targetIndex);
          setActiveSubTarget(pending.subTarget);
          pendingNavRef.current = null;
          return;
        }
        if (Date.now() < pending.expiresAt) {
          return;
        }
        pendingNavRef.current = null;
      }

      setActiveSlideIndex((prev) => {
        if (prev !== nextActive && nextActive !== 3) {
          setActiveSubTarget(null);
        }
        return nextActive;
      });
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(syncFromScroll);
    };

    syncFromScroll();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [getSlideElements]);

  useEffect(() => {
    const isModalOpen = Boolean(selectedProject) || resumeOpen;

    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      if (
        shouldIgnoreKeyboardNavigation(
          activeEl?.tagName,
          Boolean(activeEl?.isContentEditable),
          isModalOpen
        )
      ) {
        return;
      }

      if (e.key === 'PageDown' || (e.key === 'ArrowDown' && e.altKey)) {
        e.preventDefault();
        scrollToSlideIndex(getNextSlideIndex(activeSlideIndex, 'next', SECTION_SLIDES.length));
      } else if (e.key === 'PageUp' || (e.key === 'ArrowUp' && e.altKey)) {
        e.preventDefault();
        scrollToSlideIndex(getNextSlideIndex(activeSlideIndex, 'prev', SECTION_SLIDES.length));
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToSlideIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollToSlideIndex(SECTION_SLIDES.length - 1, 'contact');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlideIndex, resumeOpen, scrollToSlideIndex, selectedProject]);

  useEffect(() => {
    return () => {
      if (spotlightTimerRef.current) {
        window.clearTimeout(spotlightTimerRef.current);
      }
    };
  }, []);

  return (
    <div
      className="portfolio-shell h-[100dvh] flex flex-col overflow-hidden bg-light-surface text-light-on-surface"
      data-active-slide={activeSlideIndex}
    >
      <Navbar
        activeSlideIndex={activeSlideIndex}
        activeSubTarget={activeSubTarget}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main
        ref={scrollerRef}
        className="portfolio-scroller relative flex-1 min-h-0 overflow-y-auto lg:snap-y lg:snap-mandatory scroll-smooth"
      >
        <HeroSection isActive={activeSlideIndex === 0} onNavigate={handleNavigate} />

        <ProjectsSection
          isActive={activeSlideIndex === 1}
          onSelectProject={setSelectedProject}
        />

        <ExperienceSection isActive={activeSlideIndex === 2} />

        {/* Screen 4: Unified Technical Arsenal + Daily Planet Dispatch + Footer */}
        <div
          id="finale"
          data-slide-index="3"
          data-active={activeSlideIndex === 3 ? 'true' : 'false'}
          className="section-stage lg:min-h-full lg:snap-start lg:snap-always flex flex-col justify-between"
        >
          <ArsenalSection highlighted={arsenalHighlighted} />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
          <Footer />
        </div>
      </main>

      <SectionRail
        activeSlideIndex={activeSlideIndex}
        onSelectSlide={(idx) => scrollToSlideIndex(idx)}
        onStep={handleStep}
      />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
