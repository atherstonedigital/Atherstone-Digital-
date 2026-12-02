import * as React from 'react';

import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { CTABand } from '@/components/site/CTABand';
import { Screen } from '@/components/site/Screen';
import { resultsIndexPage as page } from '@/lib/content/pages/results';
import { isStub, STUB_LABEL } from '@/lib/content/stub';
import { buildMetadata, crumbs } from '@/lib/seo';

import { CaseStudyCard } from './_card';
import { FILTER_PARAMS, filterOptions, resultsCards, resultsFilterIsOn } from './_cards';
import { ResultsFilter, type ResultsFilterLabels } from './_filter';

// /results (plan, Results: "The Results index is the second most important page on the site... Filterable by sector
// and by problem"). One section: the breadcrumb trail (BreadcrumbList, plan Structured data), the H1 and intro from
// lib/content/pages/results.ts, then every case study as a linked card. The two filters (./_filter.tsx, run in the
// browser) show only from six case studies (./_cards.ts, FILTER_MIN_CASE_STUDIES; Dan, 2 Dec 2026); with fewer, the
// cards are a plain list in the same grid. The closing band follows.
//
// The cards carry only the figures the public repo rule allows; each case study page is noindex until it is written.

export const metadata = buildMetadata('/results');

/**
 * Phase 3 copy, approved by Dan on 12 Nov 2026: the filter group's screen-reader name, the status line, and the empty state.
 * The two labels and "All" are the content module's.
 */
const filterLabels: ResultsFilterLabels = {
  ...page.filters,
  legend: 'Filter the case studies',
  showingAll: 'Showing all {total} case studies',
  showingSome: 'Showing {count} of {total} case studies',
  empty: 'No case study carries both of those tags yet.',
  reset: 'Show all case studies',
};

export default function ResultsPage() {
  const cards = resultsCards();
  const { sectors, problems } = filterOptions(cards);
  const intro = isStub(page.intro) ? STUB_LABEL : page.intro;

  return (
    <>
      <Screen first labelledBy="page-heading">
        <header>
          <Breadcrumbs items={crumbs.results()} className="mb-space-8" />
          {/* display-2 is the H1 on every page but the homepage. */}
          <h1 id="page-heading" className="display-2 mb-space-6 max-w-[24em] text-balance">
            {page.h1}
          </h1>
          <p className="body-lg max-w-measure-lg">{intro}</p>
        </header>
        {resultsFilterIsOn() ? (
          <ResultsFilter cards={cards} sectors={sectors} problems={problems} labels={filterLabels} params={FILTER_PARAMS} />
        ) : (
          // The filter's own card grid, without the filter (./_filter.tsx renders the same list under it).
          // The cards rise into place in turn, 50ms apart, where they start below the fold (Phase 3, item 3); the
          // page head above them never moves.
          <ul data-reveal-stagger="" className="grid grid-cols-1 gap-space-6 min-[720px]:grid-cols-2 min-[720px]:gap-x-space-6">
            {cards.map((card) => (
              <li key={card.slug} className="grid">
                <CaseStudyCard card={card} />
              </li>
            ))}
          </ul>
        )}
      </Screen>

      <CTABand />
    </>
  );
}
