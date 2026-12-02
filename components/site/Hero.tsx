import * as React from 'react';

import { LinkButton } from '@/components/brand/Button';
import type { Hero as HeroContent } from '@/lib/content/types';
import { cn } from '@/lib/utils';

// The homepage hero (plan, Homepage 1): the brass eyebrow, the H1 in display-1, the sub-copy in body-lg, the primary and
// secondary buttons, the one fact line, and the hero's object beside them.
//
// Phase 2.7, step 1 (the owner's brief, 12 Nov 2026): the hero gets its object. From 1024px (lg) it is a 12-column grid:
// the copy on columns 1 to 7, the aside (the homepage's revenue chart) on 8 to 12, inside the container (Phase 3, item 8,
// took away the bleed to the viewport's edge). Below 1024px the aside stacks under the copy at the container's full
// width. The fact line sits directly under the buttons in small, with no hairline
// above it. The hero is its content plus space-16 above and below (space-12 below 720px, as every section): no minimum
// height, so it never pads itself out to a screen.
//
// The entrance (Phase 3, item 1 of Dan's brief, 2 Dec 2026): CSS from the first paint, no JavaScript, so this is a
// server component and nothing waits on hydration. The eyebrow, the H1, the standfirst, then the buttons with the fact
// line under them enter in that order: from opacity 0 and translateY(8px) to rest, 400ms each on
// cubic-bezier(0.23, 1, 0.32, 1), 60ms apart (0, 60, 120 and 180ms), once. Each step carries data-hero-step (0 to 3);
// the keyframes and delays are in app/globals.css (Phase 3 motion), inside prefers-reduced-motion: no-preference, so
// under reduce the copy stands at rest from the first paint. The chart's bars grow on their own (item 2, Chart.tsx and
// the same stylesheet), from 120ms. The GSAP entrance of Phase 2.7 and the root layout's m-enter hold are gone: GSAP
// is for the mobile drawer only. The section keeps the taste kit's hero class and data-enter on a hero that enters.

/** A step of the entrance, in order: the eyebrow, the H1, the standfirst, then the buttons and the fact line. */
type HeroStep = 0 | 1 | 2 | 3;

export interface HeroProps extends Omit<React.HTMLAttributes<HTMLElement>, 'content' | 'children'> {
  /** The hero copy, hero from lib/content/site.ts on the homepage. */
  content: HeroContent;
  /** h1 on the homepage. h2 only where the hero is shown inside another page, as on the design-system page. */
  headingLevel?: 'h1' | 'h2';
  /** Run the entrance. Off, the copy is at rest from the first paint. */
  animate?: boolean;
  /** The H1's id, for the section's aria-labelledby. Generated when left out. */
  headingId?: string;
  /**
   * Classes for the hero's one in-flow child, the box that lays out the copy: the page's container (.wrap) goes here
   * when the section itself runs full width.
   */
  wrapClassName?: string;
  /**
   * The hero's object beside the copy from 1024px, under it below: the homepage's revenue chart (a code-drawn chart with
   * its source line), whose bars grow as the copy enters.
   */
  aside?: React.ReactNode;
}

export function Hero({
  content,
  headingLevel: Heading = 'h1',
  animate = true,
  headingId,
  wrapClassName,
  aside,
  className,
  ...props
}: HeroProps) {
  const autoId = React.useId();
  const titleId = headingId ?? autoId;
  const { eyebrow, heading, headingLines, lead, primary, secondary, fact } = content;
  // One line per sentence from 720px; the whole heading when the lines are not given.
  const lines = headingLines.length > 0 ? headingLines : [heading];
  /** A step's mark, only on a hero that enters. */
  const step = (order: HeroStep) => (animate ? { 'data-hero-step': order } : undefined);

  return (
    <section
      aria-labelledby={titleId}
      // The taste kit's entrance mark (motion.md, The hero's entrance): the hero class and data-enter, on a hero that
      // enters. The entrance's CSS keys on data-enter, so a hero shown at rest (animate off) never moves.
      data-enter={animate ? '' : undefined}
      className={cn(
        'hero text-ink',
        // Content plus space-16 above and below, space-12 below 720px (Phase 2.7, step 1). No minimum height.
        'py-space-12 min-[720px]:py-space-16',
        className,
      )}
      {...props}
    >
      {/* The taste kit's hero shape (system.css: section.hero > .wrap > .hero-text): the box the page gives its
          container classes (wrapClassName), holding the composition. */}
      <div className={wrapClassName}>
        <div
          className={cn(
            'hero-text grid grid-cols-1',
            // From 1024px the copy on columns 1 to 7 and the aside on 8 to 12, 24px apart, top-aligned: a split's
            // columns start together (the gate's split-pair, SR-8; brand book, Layout: headings first and top-aligned).
            'min-[1024px]:grid-cols-12 min-[1024px]:items-start min-[1024px]:gap-x-space-6',
          )}
        >
          <div className="flex flex-col min-[1024px]:col-span-7">
            {/* The one brass eyebrow on the site (brand book, Type). */}
            <p {...step(0)} className="eyebrow mb-space-4 text-brass-600 max-[359px]:mb-space-2">
              {eyebrow}
            </p>

            {/* display-1 steps from 34px to 64px with the viewport (tokens). Each sentence is a block of its own from
                720px; the H1 enters as one step. Below 720px the H1 holds an 18ch measure so a sentence breaks between
                phrases. */}
            <Heading
              id={titleId}
              {...step(1)}
              className="display-1 mb-space-6 max-w-[18ch] max-[359px]:mb-space-4 min-[720px]:max-w-none"
            >
              {lines.map((line, index) => (
                <React.Fragment key={line}>
                  {index > 0 ? ' ' : null}
                  <span className="block">{line}</span>
                </React.Fragment>
              ))}
            </Heading>

            {/* body-lg at measure-lg; body below 360px so the 320 screen keeps the buttons above the fold. */}
            <p
              {...step(2)}
              className={cn(
                'body-lg mb-space-8 max-w-measure-lg',
                'max-[359px]:mb-space-6 max-[359px]:text-[length:var(--body-font-size)] max-[359px]:leading-[var(--body-line-height)]',
              )}
            >
              {lead}
            </p>

            {/* One primary and its one secondary (Button README), full width and stacked below 720px. */}
            <div {...step(3)} className="flex w-full flex-wrap items-center gap-space-3">
              <LinkButton link={primary} className="w-full min-[720px]:w-auto" />
              <LinkButton link={secondary} variant="secondary" className="w-full min-[720px]:w-auto" />
            </div>

            {/* The fact line: directly under the buttons in small, ink, no hairline (Phase 2.7, step 1). It enters with
                them (Phase 3, item 1). */}
            <p {...step(3)} className="small mt-space-4 text-ink">
              {fact}
            </p>
          </div>

          {aside ? (
            // Inside the container on columns 8 to 12 (Phase 3, item 8: the chart no longer bleeds to the viewport's
            // edge, so its gridlines and bars end on the container's right line).
            <div className="mt-space-12 min-w-0 min-[1024px]:col-span-5 min-[1024px]:col-start-8 min-[1024px]:mt-0">
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
