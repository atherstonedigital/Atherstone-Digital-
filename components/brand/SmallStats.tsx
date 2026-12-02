import * as React from 'react';

import type { ProofStat } from '@/lib/content/types';
import { cn } from '@/lib/utils';

// SmallStats (Phase 3, item 10, Dan's brief, 2 Dec 2026): the figures that sat in one quieter paragraph under the
// homepage's three StatBlocks, set as a row of four small stats instead. Each is a StatBlock made quieter: a rule
// hairline across the top with space-4 beneath, the figure in heading-1 (Newsreader, 32px, tabular numerals) and its
// line in small, ink-muted, at most 28ch. No brass marker, which stays the headline figures' alone, no icons, no
// counting up, never a figure without its line. A list, so a screen reader hears four items.
//
// Four across from 900px, where the StatRow above stands its three side by side, so the two rows change together; two
// by two from 720px; one column below, each under its own rule (Lists are rules, not boxes). The columns are 24px apart,
// so from 900px each spans three columns of the page's 12-column grid: 282px at 1440.

export interface SmallStatsProps extends React.HTMLAttributes<HTMLUListElement> {
  /** Exactly four, in order. Only figures already public or cleared in writing may appear in this repository. */
  stats: readonly [ProofStat, ProofStat, ProofStat, ProofStat];
}

export function SmallStats({ stats, className, ...props }: SmallStatsProps) {
  return (
    <ul
      role="list"
      className={cn(
        'grid grid-cols-1 gap-x-space-6 gap-y-space-6 min-[720px]:grid-cols-2 min-[900px]:grid-cols-4',
        className,
      )}
      {...props}
    >
      {stats.map((stat) => (
        <li key={stat.figure} className="border-t border-rule pt-space-4">
          <p className="heading-1 mb-space-2 text-ink tabular-nums">{stat.figure}</p>
          <p className="small max-w-[28ch] text-ink-muted">{stat.line}</p>
        </li>
      ))}
    </ul>
  );
}
