import * as React from 'react';

import { Wordmark } from '@/components/brand/Wordmark';
import { scorecardPage, scorecardPrintPage as page } from '@/lib/content/pages/contact';
import { contact, wordmarkDescriptor } from '@/lib/content/site';
import { isStub } from '@/lib/content/stub';
import type { Problem } from '@/lib/content/types';
import { buildMetadata } from '@/lib/seo';
import { cn } from '@/lib/utils';

import { PrintButton } from './_print-button';

// /scorecard/print (Dan, 2 Dec 2026): the scorecard as a document, two A4 pages to print or save as a PDF, until a PDF
// is made from it. It sits outside app/(site), so it has no nav and no footer: the two sheets are the page.
//
// Words: the H1 and intro are the lead magnet's (lib/content/site.ts), the seven numbers Dan's (scorecardPage.document,
// the same text /scorecard shows), the contact lines the site's. The only new words are the drafts in
// scorecardPrintPage: the two write-in labels and the print button.
//
// Layout: page one carries the wordmark, the H1, the intro and numbers 1 to 3; page two numbers 4 to 7 and the contact
// lines, so the two pages carry about the same weight. Each number: its numeral in brass, its first sentence in
// heading-2, the rest in body, then two write-in boxes on a rule-strong border (this week's figure, what it says).
// Each sheet is paper-raised on the paper ground, as a page on a desk. The sheets and the print rules are in
// app/globals.css (.scorecard-sheet, @page scorecard). data-theme="light" keeps the document light in the dark theme
// too, on screen and on the printer.

export const metadata = buildMetadata('/scorecard/print');

/** Numbers 1 to 3 on the first page, 4 to 7 on the second. */
const FIRST_PAGE = 3;

function NumberBlock({ item, index }: { item: Problem; index: number }) {
  return (
    <li className="grid grid-cols-[3rem_1fr] gap-x-space-4 border-t border-rule pt-space-4">
      <span aria-hidden="true" className="heading-1 tabular-nums text-brass-600">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="min-w-0">
        <h3 className="heading-2 text-ink">{item.title}</h3>
        <p className="body mt-space-1 text-ink-muted">{item.body}</p>
        <div className="mt-space-3 grid grid-cols-[1fr_2fr] gap-x-space-3">
          <div className="h-[15mm] rounded-radius-0 border border-rule-strong px-space-2 pt-space-1">
            <span className="small text-ink-muted">{page.writeIn.thisWeek}</span>
          </div>
          <div className="h-[15mm] rounded-radius-0 border border-rule-strong px-space-2 pt-space-1">
            <span className="small text-ink-muted">{page.writeIn.note}</span>
          </div>
        </div>
      </div>
    </li>
  );
}

function Sheet({ children, pageNumber, className }: { children: React.ReactNode; pageNumber: number; className?: string }) {
  return (
    <article
      className={cn(
        'scorecard-sheet relative mx-auto flex flex-col border border-rule bg-paper-raised text-ink',
        'min-[840px]:mb-space-8',
        className,
      )}
    >
      {children}
      <p aria-hidden="true" className="small mt-auto pt-space-4 text-right tabular-nums text-ink-muted">
        {pageNumber}/2
      </p>
    </article>
  );
}

export default function ScorecardPrintRoute() {
  const scorecard = scorecardPage.document;
  // The document is Dan's, written; a stub here would mean the copy was removed, so the build stops.
  if (isStub(scorecard)) throw new Error('/scorecard/print needs scorecardPage.document in lib/content/pages/contact.ts');
  const first = scorecard.items.slice(0, FIRST_PAGE);
  const second = scorecard.items.slice(FIRST_PAGE);

  return (
    <div data-theme="light" className="scorecard-screen min-h-screen bg-paper py-space-8 text-ink">
      <main>
        <div className="scorecard-screen-only mx-auto mb-space-6 flex w-full max-w-[210mm] justify-end px-gutter min-[840px]:px-0">
          <PrintButton label={page.print} />
        </div>

        <Sheet pageNumber={1}>
          <header className="border-b border-rule pb-space-4">
            <Wordmark className="text-[28px]" />
            <p className="small mt-space-1 text-ink-muted">{wordmarkDescriptor}</p>
          </header>
          <h1 className="display-2 mt-space-8 max-w-[18em] text-balance">{page.h1}</h1>
          <p className="body-lg mt-space-4 max-w-measure">{scorecardPage.intro}</p>
          <h2 className="heading-1 mt-space-8">{scorecard.heading}</h2>
          <ol className="mt-space-4 grid grid-cols-1 gap-y-space-4">
            {first.map((item, index) => (
              <NumberBlock key={item.title} item={item} index={index} />
            ))}
          </ol>
        </Sheet>

        <Sheet pageNumber={2}>
          <ol start={FIRST_PAGE + 1} className="grid grid-cols-1 gap-y-space-4">
            {second.map((item, index) => (
              <NumberBlock key={item.title} item={item} index={index + FIRST_PAGE} />
            ))}
          </ol>
          <footer className="mt-space-8 border-t border-rule pt-space-4">
            <p className="heading-2">Dan Le Gresley</p>
            <p className="small text-ink-muted">{wordmarkDescriptor}</p>
            <p className="body mt-space-2">
              {contact.email} <span className="text-ink-muted">·</span> {contact.phoneDisplay}{' '}
              <span className="text-ink-muted">·</span> www.atherstonedigital.com
            </p>
          </footer>
        </Sheet>
      </main>
    </div>
  );
}
