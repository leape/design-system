/**
 * Property 3: the motion level resolves per Requirement 4.3–4.5.
 */
import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { motionLevel, useMotionLevel, type MotionLevel } from '../src/motion.js';

const root = document.documentElement;
const originalMatchMedia = window.matchMedia;

/** Controllable stand-in for matchMedia('(prefers-reduced-motion: reduce)'). */
function mockReducedMotion(initial: boolean) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  const state = { matches: initial };
  window.matchMedia = (query: string): MediaQueryList =>
    ({
      get matches() {
        return query === '(prefers-reduced-motion: reduce)' && state.matches;
      },
      media: query,
      onchange: null,
      addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
        listeners.add(listener);
      },
      removeEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
        listeners.delete(listener);
      },
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
  return {
    set(matches: boolean) {
      state.matches = matches;
      for (const listener of listeners) listener({ matches } as MediaQueryListEvent);
    },
    listenerCount: () => listeners.size,
  };
}

beforeEach(() => {
  root.removeAttribute('data-motion');
});

afterEach(() => {
  root.removeAttribute('data-motion');
  window.matchMedia = originalMatchMedia;
});

describe('motionLevel()', () => {
  const cases: Array<[string | null, boolean, MotionLevel]> = [
    [null, false, 'full'],
    [null, true, 'reduced'],
    ['full', false, 'full'],
    ['full', true, 'full'],
    ['reduced', false, 'reduced'],
    ['reduced', true, 'reduced'],
    ['off', false, 'off'],
    ['off', true, 'off'],
  ];

  it.each(cases)('data-motion=%s, prefers-reduced-motion=%s → %s', (attribute, reduced, level) => {
    mockReducedMotion(reduced);
    if (attribute !== null) root.setAttribute('data-motion', attribute);
    expect(motionLevel()).toBe(level);
  });

  it('treats an unknown data-motion value as full, like the CSS', () => {
    mockReducedMotion(true);
    root.setAttribute('data-motion', 'fast');
    expect(motionLevel()).toBe('full');
  });

  it('reads the given root element', () => {
    mockReducedMotion(false);
    const element = document.createElement('div');
    element.setAttribute('data-motion', 'off');
    expect(motionLevel(element)).toBe('off');
  });
});

describe('useMotionLevel()', () => {
  it('re-renders when data-motion changes', async () => {
    mockReducedMotion(false);
    const { result } = renderHook(() => useMotionLevel());
    expect(result.current).toBe('full');

    act(() => root.setAttribute('data-motion', 'off'));
    await waitFor(() => expect(result.current).toBe('off'));

    act(() => root.setAttribute('data-motion', 'reduced'));
    await waitFor(() => expect(result.current).toBe('reduced'));

    act(() => root.removeAttribute('data-motion'));
    await waitFor(() => expect(result.current).toBe('full'));
  });

  it('re-renders when the reduced-motion media query changes', () => {
    const media = mockReducedMotion(false);
    const { result, unmount } = renderHook(() => useMotionLevel());
    expect(result.current).toBe('full');

    act(() => media.set(true));
    expect(result.current).toBe('reduced');

    act(() => media.set(false));
    expect(result.current).toBe('full');

    unmount();
    expect(media.listenerCount()).toBe(0);
  });
});
