import type { ProofData } from './types';

// The homepage proof block: the three StatBlock figures with their lines, the row of four small stats and the source
// note beneath them, and the online store revenue chart (the hero's). The Xshowhome figures and the chart were cleared
// for publication by the client's written permission (Dan, 12 Nov 2026), so they are committed here and ship in every
// build. Values as supplied on 11 Nov 2026, unrounded; the apostrophes are set typographically, as in the rest of the
// content.
//
// Phase 3, item 10 (Dan's brief, 2 Dec 2026): the online orders figure is the third headline figure in place of 16,193.
// "36 to 347" set at the 96px figure size is about 430px wide, wider than a third of the container (384px at 1440), so
// the figure is 347 and its line says where it started. 16,193 and the rest of what was one quieter paragraph (the
// conversion rate, the hours automated and the Ranch Creative revenue) are the small stats, in this order, and the
// paragraph's last sentence is the source note. The words are the paragraph's, rearranged; nothing new is claimed.
//
// next.config.mjs still swaps in lib/content/proof-data.private.ts (gitignored) when that file exists, for any future
// figure that waits on a client's permission. It must export the same `proofData`, typed as ProofData. There is no
// private file at present.

export const proofData: ProofData = {
  figures: [
    {
      figure: '7x',
      line: 'Online store revenue year on year for a furniture retailer, £6.9k to £48.8k a month, Oct 2025 to Oct 2026',
    },
    {
      figure: '4.2x',
      line: 'Average Google Ads ROAS across 2026 for the same retailer, with monthly spend scaled sevenfold',
    },
    {
      figure: '347',
      line: 'Online orders a month, up from 36',
    },
  ],
  smallStats: [
    { figure: '16,193', line: 'Product records remediated in one furniture catalogue' },
    { figure: 'More than 2x', line: 'Conversion rate' },
    { figure: '120+', line: 'Hours a month of manual work automated' },
    { figure: '£250k', line: 'Monthly revenue within six months for a home and interiors brand, via Ranch Creative' },
  ],
  sourceNote: 'All figures from the clients’ own Shopify and ad accounts.',
  chart: {
    title: 'Online store revenue: £6.9k in Oct 2025 to £48.8k in Oct 2026',
    source: 'Shopify analytics, xshowhome.com, Online Store channel only, pulled 9 Nov 2026',
    data: [
      { label: 'Nov 24', value: 1989 },
      { label: 'Dec 24', value: -143 },
      { label: 'Jan 25', value: 17697 },
      { label: 'Feb 25', value: 13118 },
      { label: 'Mar 25', value: 9007 },
      { label: 'Apr 25', value: 6891 },
      { label: 'May 25', value: 2737 },
      { label: 'Jun 25', value: 8997 },
      { label: 'Jul 25', value: 3804 },
      { label: 'Aug 25', value: 2812 },
      { label: 'Sep 25', value: 4576 },
      { label: 'Oct 25', value: 6865, emphasis: true },
      { label: 'Nov 25', value: 3430 },
      { label: 'Dec 25', value: 9343 },
      { label: 'Jan 26', value: 13806 },
      { label: 'Feb 26', value: 16733 },
      { label: 'Mar 26', value: 22633 },
      { label: 'Apr 26', value: 21082 },
      { label: 'May 26', value: 32134 },
      { label: 'Jun 26', value: 37573 },
      { label: 'Jul 26', value: 24608 },
      { label: 'Aug 26', value: 44619 },
      { label: 'Sep 26', value: 35423 },
      { label: 'Oct 26', value: 48847, emphasis: true },
    ],
  },
};
