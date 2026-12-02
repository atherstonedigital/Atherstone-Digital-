import * as React from 'react';

import { SectionHeading } from '@/components/brand/SectionHeading';
import { STUB_LABEL } from '@/lib/content/stub';
import { cn } from '@/lib/utils';

// The frame every section of the site sits on, the homepage included, and the visible stub.
//
// Phase 2.7, step 4 (the owner's brief: kill the dead space): a section is its content plus space-16 above and below
// (space-12 below 720px), with no minimum and no maximum height. The 60dvh floor of Phases 2.4 to 2.6 is gone: on a
// section shorter than it, it left a blank slab of about 150px (above Sectors and above Meet Dan). The two green bands
// (ground band) take space-24 above and below from 720px (space-16 below), the only sections that do. The page's first
// section (the page head) takes space-24 above and below from 1200px (brand book, Layout: the hero) and sits straight
// under the nav. The homepage hero is its own component.
//
// Every frame is a <section> with exactly one child, the container (class wrap), so <main> is made of sections only and
// each section holds one wrap on the container's lines (the gate's one-section and container-edges). The page head's
// wrap holds one .hero-text, as the kit's hero does. A frame that holds several sections, each with its own
// SectionHeading, is still a <section>: it is unnamed, so it is no landmark, and the sections inside keep their own
// labels. Frames are divided by a full-width rule (brand book, Rules), except where the
// ground changes: the green band needs no rule, nor does the frame after it.
//
// Height in dvh, never vh (brand book, Layout; Phase 2.4, step 15). Anchor jumps land below the fixed nav through the
// root's scroll-padding-top, so a frame's top padding no longer carries the nav's height.

/** The page container: at most the container token wide, inside a gutter on each side (as Nav, Footer, CTABand). */
export const container = 'wrap mx-auto w-[min(100%_-_2_*_var(--gutter),var(--container))]';

/** A section's padding: space-12 below 720px, space-16 from 720px (brand book, Layout and spacing). */
export const sectionPadding = 'py-space-12 min-[720px]:py-space-16';

/** A green band's padding: space-16 below 720px, space-24 from 720px (Phase 2.7, step 4). */
const bandPadding = 'py-space-16 min-[720px]:py-space-24';

/** The page head's padding: as a section's, then space-24 from 1200px (brand book, Layout: the hero). */
const firstPadding = 'py-space-12 min-[720px]:py-space-16 min-[1200px]:py-space-24';

/** The space between sections that share a frame, as between frames. */
const sectionGap = 'gap-space-12 min-[720px]:gap-space-16';

export interface ScreenProps extends Omit<React.HTMLAttributes<HTMLElement>, 'children'> {
  /**
   * Kept for the pages that pass it. Every frame now renders a <section>: div used to mark a frame holding several
   * sections, and still means the frame takes no label of its own.
   */
  as?: 'section' | 'div';
  /** The id of the heading that labels the section. */
  labelledBy?: string;
  /** The page head: straight under the nav, with no rule above it and space-24 above and below from 1200px. */
  first?: boolean;
  /**
   * Phase 1's phone screen count. Taken out of the props so it never reaches the DOM; it sets nothing since sections
   * took their content's height (Phase 2.4).
   */
  phoneScreens?: 1 | 2;
  /**
   * Kept for the pages that pass it: the last frame before the CTABand. Every frame is now as tall as its content
   * (Phase 2.7, step 4), so it sets nothing.
   */
  closing?: boolean;
  /**
   * paper (the default), or band: the full-bleed green-900 ground with on-green text (brand book, Colour; the band
   * token, which is green-900 and on-green in the light theme and the contact band's colours in the dark one).
   */
  ground?: 'paper' | 'band';
  /** The full-width rule above the frame. Default: on, except on the first frame and on the band. */
  rule?: boolean;
  /** Classes for the inner container. */
  innerClassName?: string;
  children: React.ReactNode;
}

export function Screen({
  as,
  labelledBy,
  first = false,
  phoneScreens: _phoneScreens,
  closing: _closing,
  ground = 'paper',
  rule,
  className,
  innerClassName,
  children,
  ...props
}: ScreenProps) {
  const band = ground === 'band';
  const showRule = rule ?? (!first && !band);
  return (
    <section
      aria-labelledby={as === 'div' ? undefined : labelledBy}
      className={cn(
        band ? 'bg-band text-on-band' : 'text-ink',
        showRule && 'border-t border-rule',
        first ? firstPadding : band ? bandPadding : sectionPadding,
        className,
      )}
      {...props}
    >
      {first ? (
        // The page head is the page's hero to the taste kit (its first section): one .hero-text inside the .wrap
        // holds its content (system.css: section.hero > .wrap > .hero-text; the gate's container-edges, SR-6).
        <div className={container}>
          <div className={cn('hero-text grid grid-cols-1 content-start', sectionGap, innerClassName)}>{children}</div>
        </div>
      ) : (
        <div className={cn(container, 'grid grid-cols-1 content-start', sectionGap, innerClassName)}>{children}</div>
      )}
    </section>
  );
}

// ------------------------------------------------------------------ stubs

/**
 * The visible mark where the plan has not written the copy yet (Phase 3 decisions 3 and 4): STUB_LABEL in ink, in the
 * type the copy will take, so the gap is plain to see and the page never ships placeholder prose. data-stub lets a
 * review script count them.
 */
export function Stub({
  size = 'body',
  className,
  ...props
}: { size?: 'body' | 'body-lg' } & Omit<React.HTMLAttributes<HTMLParagraphElement>, 'children'>) {
  // Extra attributes pass through, so a stub that stands where revealed copy would stand takes its data-reveal.
  return (
    <p
      data-stub=""
      className={cn(size === 'body-lg' ? 'body-lg max-w-measure-lg' : 'body max-w-measure', className)}
      {...props}
    >
      {STUB_LABEL}
    </p>
  );
}

/** A section the plan names whose copy is not written yet: its SectionHeading, then the stub. */
export function StubSection({ heading, headingId, id }: { heading: string; headingId: string; id?: string }) {
  return (
    <section aria-labelledby={headingId} id={id} className="min-w-0">
      <SectionHeading heading={heading} headingId={headingId} />
      <Stub data-reveal="" />
    </section>
  );
}
