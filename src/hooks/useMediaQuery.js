import { useState, useEffect } from 'react';

/**
 * Custom hook for responsive media query matching.
 * Returns true when the provided CSS media query string matches.
 *
 * @param {string} query - CSS media query string, e.g. '(min-width: 768px)'
 * @returns {boolean} Whether the media query currently matches
 *
 * @example
 * const isMobile = useMediaQuery('(max-width: 767px)');
 * const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
 * const isDesktop = useMediaQuery('(min-width: 1024px)');
 * const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
 * const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
 */
export default function useMediaQuery(query) {
  const getMatches = (q) => {
    if (typeof window !== 'undefined') {
      return window.matchMedia(q).matches;
    }
    return false;
  };

  const [matches, setMatches] = useState(() => getMatches(query));

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQueryList = window.matchMedia(query);

    const handleChange = (event) => {
      setMatches(event.matches);
    };

    // Set initial value in case it changed between render and effect
    setMatches(mediaQueryList.matches);

    // Modern browsers
    if (mediaQueryList.addEventListener) {
      mediaQueryList.addEventListener('change', handleChange);
      return () => mediaQueryList.removeEventListener('change', handleChange);
    }
    // Safari < 14 fallback
    mediaQueryList.addListener(handleChange);
    return () => mediaQueryList.removeListener(handleChange);
  }, [query]);

  return matches;
}

// ── Preset breakpoint hooks ──────────────────────────────────

/** @returns {boolean} True when viewport width < 475px */
export function useIsMobileSmall() {
  return useMediaQuery('(max-width: 474px)');
}

/** @returns {boolean} True when viewport width < 768px */
export function useIsMobile() {
  return useMediaQuery('(max-width: 767px)');
}

/** @returns {boolean} True when viewport width is 768px–1023px */
export function useIsTablet() {
  return useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
}

/** @returns {boolean} True when viewport width >= 1024px */
export function useIsDesktop() {
  return useMediaQuery('(min-width: 1024px)');
}

/** @returns {boolean} True when viewport width >= 1280px */
export function useIsLargeDesktop() {
  return useMediaQuery('(min-width: 1280px)');
}

/** @returns {boolean} True when user prefers reduced motion */
export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/** @returns {boolean} True when user's OS is set to dark mode */
export function usePrefersDarkMode() {
  return useMediaQuery('(prefers-color-scheme: dark)');
}

/** @returns {boolean} True on touch-primary devices */
export function useIsTouchDevice() {
  return useMediaQuery('(hover: none) and (pointer: coarse)');
}
