export type SlideId = 'intro' | 'projects' | 'experience' | 'finale';

export interface SectionSlide {
  id: SlideId;
  index: number;
  pageNumber: string;
  label: string;
  shortLabel: string;
  navTargets: readonly string[];
}

export const SECTION_SLIDES: readonly SectionSlide[] = [
  {
    id: 'intro',
    index: 0,
    pageNumber: '01',
    label: 'Front Page',
    shortLabel: 'Intro',
    navTargets: ['intro'],
  },
  {
    id: 'projects',
    index: 1,
    pageNumber: '02',
    label: 'Projects Grid',
    shortLabel: 'Projects',
    navTargets: ['projects'],
  },
  {
    id: 'experience',
    index: 2,
    pageNumber: '03',
    label: 'Open Source Experience',
    shortLabel: 'Experience',
    navTargets: ['experience'],
  },
  {
    id: 'finale',
    index: 3,
    pageNumber: '04',
    label: 'Skills & Dispatch',
    shortLabel: 'Contact',
    navTargets: ['arsenal', 'contact', 'finale'],
  },
] as const;

export function resolveSlideIndexFromTarget(target: string): number {
  const normalized = target.replace(/^#/, '').trim().toLowerCase();
  const match = SECTION_SLIDES.find(
    (slide) => slide.id === normalized || slide.navTargets.includes(normalized)
  );
  return match ? match.index : 0;
}

export function getActiveSlideFromScroll(
  scrollTop: number,
  sectionOffsets: readonly number[],
  viewportHeight: number
): number {
  if (sectionOffsets.length === 0) return 0;
  const probeY = Math.max(0, scrollTop) + Math.max(0, viewportHeight) * 0.42;
  let activeIndex = 0;

  for (let i = 0; i < sectionOffsets.length; i += 1) {
    if (probeY >= sectionOffsets[i]) {
      activeIndex = i;
    } else {
      break;
    }
  }

  return activeIndex;
}

export function computeScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0) return 1;
  const raw = scrollTop / maxScroll;
  return Math.min(1, Math.max(0, raw));
}

export function getNextSlideIndex(
  currentIndex: number,
  direction: 'next' | 'prev' | 'first' | 'last',
  totalSlides: number = SECTION_SLIDES.length
): number {
  if (totalSlides <= 0) return 0;
  const maxIndex = totalSlides - 1;
  const safeCurrent = Math.min(maxIndex, Math.max(0, currentIndex));

  switch (direction) {
    case 'next':
      return Math.min(maxIndex, safeCurrent + 1);
    case 'prev':
      return Math.max(0, safeCurrent - 1);
    case 'first':
      return 0;
    case 'last':
      return maxIndex;
  }
}

export function shouldIgnoreKeyboardNavigation(
  tagName: string | undefined,
  isContentEditable: boolean,
  isModalOpen: boolean
): boolean {
  if (isModalOpen || isContentEditable) return true;
  if (!tagName) return false;
  const upper = tagName.toUpperCase();
  return upper === 'INPUT' || upper === 'TEXTAREA' || upper === 'SELECT';
}
