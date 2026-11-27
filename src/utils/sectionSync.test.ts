import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SECTION_SLIDES,
  computeScrollProgress,
  getActiveSlideFromScroll,
  getNextSlideIndex,
  resolveSlideIndexFromTarget,
  shouldIgnoreKeyboardNavigation,
} from './sectionSync';

test('resolveSlideIndexFromTarget maps all nav anchors including arsenal and contact', () => {
  assert.equal(resolveSlideIndexFromTarget('#intro'), 0);
  assert.equal(resolveSlideIndexFromTarget('projects'), 1);
  assert.equal(resolveSlideIndexFromTarget('#experience'), 2);
  assert.equal(resolveSlideIndexFromTarget('#arsenal'), 3);
  assert.equal(resolveSlideIndexFromTarget('#contact'), 3);
  assert.equal(resolveSlideIndexFromTarget('unknown'), 0);
});

test('getActiveSlideFromScroll selects the section owning the viewport center probe', () => {
  const offsets = [0, 830, 1660, 2490];
  const vh = 830;

  assert.equal(getActiveSlideFromScroll(0, offsets, vh), 0);
  assert.equal(getActiveSlideFromScroll(450, offsets, vh), 0);
  assert.equal(getActiveSlideFromScroll(500, offsets, vh), 1);
  assert.equal(getActiveSlideFromScroll(830, offsets, vh), 1);
  assert.equal(getActiveSlideFromScroll(1660, offsets, vh), 2);
  assert.equal(getActiveSlideFromScroll(2490, offsets, vh), 3);
});

test('computeScrollProgress clamps cleanly between 0 and 1', () => {
  assert.equal(computeScrollProgress(0, 3320, 830), 0);
  assert.equal(computeScrollProgress(1245, 3320, 830), 0.5);
  assert.equal(computeScrollProgress(2490, 3320, 830), 1);
  assert.equal(computeScrollProgress(-50, 3320, 830), 0);
  assert.equal(computeScrollProgress(9999, 3320, 830), 1);
  assert.equal(computeScrollProgress(0, 800, 800), 1);
});

test('getNextSlideIndex clamps transitions within slide bounds', () => {
  const total = SECTION_SLIDES.length;
  assert.equal(getNextSlideIndex(0, 'prev', total), 0);
  assert.equal(getNextSlideIndex(0, 'next', total), 1);
  assert.equal(getNextSlideIndex(2, 'next', total), 3);
  assert.equal(getNextSlideIndex(3, 'next', total), 3);
  assert.equal(getNextSlideIndex(2, 'first', total), 0);
  assert.equal(getNextSlideIndex(1, 'last', total), 3);
});

test('shouldIgnoreKeyboardNavigation respects form fields and open modals', () => {
  assert.equal(shouldIgnoreKeyboardNavigation('INPUT', false, false), true);
  assert.equal(shouldIgnoreKeyboardNavigation('textarea', false, false), true);
  assert.equal(shouldIgnoreKeyboardNavigation('DIV', true, false), true);
  assert.equal(shouldIgnoreKeyboardNavigation('BODY', false, true), true);
  assert.equal(shouldIgnoreKeyboardNavigation('BODY', false, false), false);
});
