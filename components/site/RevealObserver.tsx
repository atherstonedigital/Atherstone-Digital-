'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';

// The scroll reveal (Phase 3, items 3 and 4 of Dan's brief, 2 Dec 2026, approved over the brand book's "animate colour,
// the press and the drawer, nothing else"): blocks below the fold rise into place once as they enter the viewport. One
// IntersectionObserver for the whole site, mounted once in components/site/SiteShell.tsx. It renders nothing.
//
// The contract every component and page uses (the CSS is in app/globals.css, Phase 3 motion):
//   - data-reveal on a block: opacity from 0 and an 8px rise, 500ms.
//   - data-reveal-stagger on a list or row: its direct children do the same in turn, 50ms apart.
//   - data-reveal="clip" on a photograph: clip-path from inset(0 0 100% 0) to inset(0), 600ms.
//   - Never put a mark inside a marked element (a stagger's children count as marked). SectionHeading carries its own
//     data-reveal, so mark its siblings, never a wrapper round it. A mark inside a mark is ignored here: the outer one
//     reveals the whole.
//   - Never mark the hero or a page's head (the H1 and what stands with it in Screen first).
//
// Nothing is hidden unless this script hides it, and it only hides what is below the viewport when it first looks:
//   - On the first observation of an element, if any of it is on screen, or it is above the viewport (a page opened at
//     an anchor), it is left alone for good. Only an element wholly below the viewport becomes pending, which the CSS
//     hides (opacity 0 and 8px down, or clipped) inside prefers-reduced-motion: no-preference. It is below the fold,
//     so hiding it never shows.
//   - A pending element turns to in when its first pixel enters the viewport, once, and is unobserved. The CSS then
//     runs its animation with fill-mode backwards, so at rest nothing holds its opacity or transform. The root is the
//     viewport itself, with no margin: a margin that shrank it would leave a block in that strip on screen but hidden.
//   - A block that takes focus is shown at rest at once: a focusin inside a pending or still rising element (a Tab, a
//     find-in-page jump that focuses, a screen reader moving focus) sets it to done and unobserves it, before the
//     browser paints, so keyboard focus never lands on hidden or half-faded content (WCAG 2.4.7) and the rise only
//     plays for scrolling.
//   - No JavaScript, reduced motion, an old browser without IntersectionObserver, or an element that is not displayed
//     (it has no box, so it reads as on screen): nothing is hidden.
// On a client-side navigation the pathname changes and the new page is scanned the same way. An element already seen
// keeps its state, so nothing reveals twice.

const MARKED = '[data-reveal], [data-reveal-stagger]';
const STATE = 'data-reveal-state';

/** The viewport itself: anything with a pixel on screen is never pending. */
const ROOT_MARGIN = '0px';

function reducedMotion() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function RevealObserver() {
  const pathname = usePathname();

  React.useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || reducedMotion()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          const state = element.getAttribute(STATE);
          if (state === null) {
            // The first look: hide only what is wholly below the viewport.
            const { top } = entry.boundingClientRect;
            if (entry.isIntersecting || top < window.innerHeight) {
              element.setAttribute(STATE, 'done');
              observer.unobserve(element);
            } else {
              element.setAttribute(STATE, 'pending');
            }
          } else if (state === 'pending' && entry.isIntersecting) {
            element.setAttribute(STATE, 'in');
            observer.unobserve(element);
          }
        }
      },
      { rootMargin: ROOT_MARGIN, threshold: 0 },
    );

    for (const element of Array.from(document.querySelectorAll<HTMLElement>(MARKED))) {
      const state = element.getAttribute(STATE);
      if (state === 'in' || state === 'done') continue;
      // A mark inside a mark: the outer one carries it.
      if (element.parentElement?.closest(MARKED)) continue;
      // The hero enters by itself (components/site/Hero.tsx); nothing in it is revealed.
      if (element.closest('.hero')) continue;
      observer.observe(element);
    }

    // Focus shows a block at rest: a pending block (or the pending list whose child takes focus) goes straight to
    // done, which has no CSS, so it is visible with its focus ring in the same frame. A block still rising (in) is
    // cut to rest the same way.
    const onFocusIn = (event: FocusEvent) => {
      const host = (event.target as Element | null)?.closest?.(
        '[data-reveal-state="pending"], [data-reveal-state="in"]',
      );
      if (host) {
        host.setAttribute(STATE, 'done');
        observer.unobserve(host);
      }
    };
    document.addEventListener('focusin', onFocusIn);

    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', onFocusIn);
    };
  }, [pathname]);

  return null;
}
