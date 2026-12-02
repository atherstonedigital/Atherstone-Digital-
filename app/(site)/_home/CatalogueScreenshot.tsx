import * as React from 'react';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { getImageProps } from 'next/image';

import { splitSizes } from '@/components/site/Photograph';
import type { Photo } from '@/lib/images';
import { cn } from '@/lib/utils';

// The screenshot beside Gary's testimonial on the homepage (Phase 2.4 step 9, Phase 2.5 step 4, Phase 2.6 step 3): the
// Xshowhome catalogue. The brief asked for the Shopify admin; that is not reachable from the build machine, so it is the
// live storefront's furniture collection with the product type filter open, captured 12 Nov 2026, and the source line
// says so. If the screenshot is ever missing, the stand-in holds its place: a paper-raised block at 4:3 with a rule
// border and the small text "Screenshot to follow", never a stock image or anything that looks like a screenshot.
//
// The screenshot goes through the image pipeline like every photograph (CLAUDE.md: under 150kb, WebP, optimised before
// it ships; images.unoptimized is on, so a raw PNG would ship as it is). Dan saves the PNG as
// public/images/xshowhome-catalogue.png, as the brief asks, and runs `npm run images`: scripts/images.mjs moves it to
// assets/screenshots/, cuts its crops, writes their WebP renditions into public/images/ and the manifest
// lib/screenshots.json, which this server component reads once per build. Xshowhome cleared the screenshot in writing
// (Dan, 12 Nov 2026): the renditions and the manifest are committed, the original stays local in assets/screenshots/.
// A PNG left in public/images/ stops the build, so it can never ship raw.
//
// Phase 3, item 11 (Dan's brief, 2 Dec 2026): the whole 1440 by 1080 page at 588px made its text about 6px, so the
// block now shows a legible crop, and a narrower one on a phone, as a <picture> (art direction: the crops differ, not
// only their sizes). From 520px the wide crop: the filters, the first five product types with their counts and the
// first product, its text at 98% of its size on the site at 1440 (588px), 81% at 1024 and 70% at 900, where the column
// is narrowest. Below 520px the narrow crop: the product type list alone, 112% at 390 (358px) and 107% at 375. Each
// source names its own width and height, so the browser reserves the right box for the crop it picks and nothing
// shifts. No blurred placeholder: the img's background would be one crop's while the other loads; the frame shows
// paper-raised until it arrives. One alt text, true of both crops. scripts/images.mjs gives the two boxes. As next's
// own art-direction pattern does, getImageProps works out the img's props; the export runs with images.unoptimized, so
// the srcset and sizes are set here from the renditions, as Photograph sets them.
//
// Either way the source line sits beneath in small, ink-muted, with the class source-line (brand book, Imagery: the one
// caption the brand keeps; the taste gate's visual-caption waiver names it). The screenshot sits flush on paper with a
// rule border and radius-0, never tilted or framed as a device.
//
// The block sits in the right half of the split, on the page's one split line (x 732 at 1440). Stacked below 900px it
// opens on a rule hairline with space-4 beneath, as a testimonial does; from 900px the frame's own rule border is its
// top edge, level with the hairline over Gary's quote beside it (Polish review: two rules 17px apart).

/** The brief's line (Phase 2.5 step 4) named the Shopify admin; this one names what the screenshot shows. */
const SOURCE = 'xshowhome.com, furniture collection, captured 12 Nov 2026';

const MANIFEST = path.join(process.cwd(), 'lib', 'screenshots.json');
const DROPPED = path.join(process.cwd(), 'public', 'images', 'xshowhome-catalogue.png');

/** Where the wide crop takes over from the narrow one. Below it the block is the container's width, under 488px. */
const WIDE_FROM = '(min-width: 520px)';
/** The narrow crop's rendered width: the container's, below 520px (the gutter is 16px there). */
const narrowSizes = 'calc(100vw - 32px)';

/** One crop's renditions from the manifest, when the pipeline has made them and they are all here. */
function crop(entries: Partial<Record<string, Photo>>, key: string): Photo | null {
  const photo = entries[key];
  if (!photo) return null;
  const files = photo.srcSet.split(',').map((candidate) => candidate.trim().split(/\s+/)[0] ?? '');
  const allHere = files.every((src) => existsSync(path.join(process.cwd(), 'public', src)));
  return allHere ? photo : null;
}

/** The wide and narrow crops, each null when the pipeline has not made it. */
function catalogueScreenshot(): { wide: Photo | null; narrow: Photo | null } {
  if (existsSync(DROPPED)) {
    throw new Error(
      'public/images/xshowhome-catalogue.png would ship as a raw PNG: run `npm run images`, which moves it to ' +
        'assets/screenshots/ and writes its WebP renditions.',
    );
  }
  if (!existsSync(MANIFEST)) return { wide: null, narrow: null };
  const entries = JSON.parse(readFileSync(MANIFEST, 'utf8')) as Partial<Record<string, Photo>>;
  return { wide: crop(entries, 'xshowhomeCatalogue'), narrow: crop(entries, 'xshowhomeCatalogueNarrow') };
}

export function CatalogueScreenshot({ className }: { className?: string }) {
  const { wide, narrow } = catalogueScreenshot();
  // The img is the narrow crop with the wide one as a source from 520px; with only one crop made, that one alone.
  const base = narrow ?? wide;
  const baseSizes = base === narrow ? narrowSizes : splitSizes;
  const img = base
    ? getImageProps({
        src: base.src,
        width: base.width,
        height: base.height,
        alt: base.alt,
        sizes: baseSizes,
        loading: 'lazy',
      }).props
    : null;
  return (
    <figure
      className={cn(
        'min-w-0 border-t border-rule pt-space-4',
        'min-[900px]:border-t-0 min-[900px]:pt-0',
        className,
      )}
    >
      {base && img ? (
        <picture>
          {wide && narrow ? (
            <source
              media={WIDE_FROM}
              srcSet={wide.srcSet}
              sizes={splitSizes}
              width={wide.width}
              height={wide.height}
            />
          ) : null}
          <img
            {...img}
            alt={base.alt}
            srcSet={base.srcSet}
            sizes={baseSizes}
            className="block h-auto w-full rounded-radius-0 border border-rule bg-paper-raised"
          />
        </picture>
      ) : (
        <div className="flex aspect-[4/3] w-full rounded-radius-0 border border-rule bg-paper-raised p-space-4">
          <p className="small text-ink-muted">Screenshot to follow</p>
        </div>
      )}
      <figcaption className="source-line small mt-space-3 max-w-measure text-ink-muted">{SOURCE}</figcaption>
    </figure>
  );
}
