// /contact, /contact/thank-you, /scorecard, /privacy and /terms: the pages the plan describes in a line or two.
//
// /contact (plan: "Same form as the homepage, plus the Calendly embed", title tag given): the H1 and intro are the
// homepage form's heading and intro, verbatim, and the form is contactSection. /contact/thank-you (plan: "a thank-you
// page that links to two case studies") reuses the Phase 1 confirmation copy. /scorecard carries the homepage lead
// magnet's copy; the scorecard document is not written (plan, open decisions), so the page is noindex until it is.
//
// Approved by Dan on 12 Nov 2026: every meta description here, the title tags of /contact/thank-you, /scorecard,
// /privacy and /terms, the Calendly block's title, and the H1s of /contact/thank-you, /privacy and /terms.

import { contact, contactSection, leadMagnet } from '../site';
import type { ContactPage, LegalPage, ScorecardPage, ScorecardPrintPage, ThankYouPage } from '../types';

export const contactPage: ContactPage = {
  meta: {
    // Plan, verbatim.
    title: 'Contact Atherstone Digital | Book a 30-minute call',
    description:
      'Tell me about your business in three to five lines, or book a 30-minute call. I read every brief myself.',
  },
  h1: contactSection.heading,
  intro: contactSection.intro,
  calendly: {
    // The button label everywhere else, verbatim.
    heading: 'Book a 30-minute call',
    url: contact.calendlyUrl,
    // The embed's iframe title, for screen readers.
    title: 'Book a 30-minute call with Dan Le Gresley (Calendly)',
  },
};

export const thankYouPage: ThankYouPage = {
  meta: {
    title: 'Thank You | Atherstone Digital',
    description: 'Your brief is with me. I read every brief myself and will reply with a few questions or a time to talk.',
  },
  // Phase 1 copy (approved by Dan on 12 Nov 2026), from the brief form's confirmation (contactSection.confirmation), without the visitor's address.
  h1: 'Thank you. Your brief is with me.',
  body: 'I read every brief myself and will reply with a few questions or a time to talk.',
  followUpLead: contactSection.confirmation.followUpLead,
  links: contactSection.confirmation.links,
};

export const scorecardPage: ScorecardPage = {
  meta: {
    // The plan names the lead magnet in title case; as a title tag it keeps that.
    title: 'The Showroom Retailer’s Online Scorecard | Atherstone Digital',
    description:
      'The seven numbers a showroom retailer should check every Monday morning, and what each one says about the website. Two pages, sent by email.',
  },
  h1: leadMagnet.heading,
  intro: leadMagnet.description,
  // Dan's copy, verbatim (2 Dec 2026). Each number is split at its first full stop: the first sentence is the line in
  // bold, the rest follows it, so the two read back as Dan wrote them. /scorecard and /scorecard/print both render it.
  document: {
    heading: 'The seven numbers',
    items: [
      {
        title: 'Online revenue against the same week last year.',
        body: 'Not last week. Furniture is seasonal, and week on week tells you nothing.',
      },
      {
        title: 'Conversion rate, sessions to orders.',
        body: 'If it moves and traffic didn’t, something on the site changed.',
      },
      {
        title: 'Enquiries that started online: calls, forms, appointment requests and directions clicks.',
        body: 'This is the showroom’s share of the website’s work.',
      },
      {
        title: 'Blended return on ad spend.',
        body: 'Total online revenue divided by total ad spend, not the figure each platform reports about itself.',
      },
      {
        title: 'Products disapproved or limited in Google Merchant Center.',
        body: 'Every one is a product you are paying to stock and not showing.',
      },
      {
        title: 'Email’s share of online revenue.',
        body: 'Under a fifth usually means the flows are missing, not that customers don’t read email.',
      },
      {
        title: 'Sample and swatch requests, and how many became orders.',
        body: 'For a considered purchase this is the earliest sign of next month.',
      },
    ],
  },
};

/**
 * /scorecard/print (Dan, 2 Dec 2026: "build a print-styled two-page route at /scorecard/print from the seven numbers").
 * The H1, intro and the seven numbers are scorecardPage's, so the two never drift apart. Drafts for Dan to approve:
 * the title tag, the meta description, the two write-in labels and the print button's label. noindex (lib/seo.ts).
 */
export const scorecardPrintPage: ScorecardPrintPage = {
  meta: {
    // Draft.
    title: 'The Showroom Retailer’s Online Scorecard, to print | Atherstone Digital',
    // Draft.
    description: 'The seven numbers to check every Monday morning, set out on two A4 pages to print or save as a PDF.',
  },
  h1: leadMagnet.heading,
  // Drafts: the two boxes under each number, for this week's figure and a line on what it means.
  writeIn: { thisWeek: 'This week', note: 'What it says' },
  // Draft.
  print: 'Print or save as PDF',
};

export const privacyPage: LegalPage = {
  meta: {
    title: 'Privacy Policy | Atherstone Digital',
    description: 'How Atherstone Digital collects, uses and protects your data under UK GDPR.',
  },
  h1: 'Privacy policy',
  // The pre-rebuild text is dated October 2023 and needs updating for the brief form's new fields, the Calendly embed
  // and GA4 before launch.
  source: 'app/(legacy)/privacy/page.tsx',
};

export const termsPage: LegalPage = {
  meta: {
    title: 'Terms of Service | Atherstone Digital',
    description: 'The terms on which Atherstone Digital provides its ecommerce services.',
  },
  h1: 'Terms of service',
  source: 'app/(legacy)/terms/page.tsx',
};
