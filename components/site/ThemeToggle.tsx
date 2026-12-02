'use client';

import { cn } from '@/lib/utils';
import { THEME_ATTRIBUTE, THEME_STORAGE_KEY, type Theme } from '@/lib/theme';

/**
 * A text button labelled with the theme it switches to: "Dark theme" while light shows, "Light theme" while dark
 * shows. The page follows the system setting until the visitor presses it; the choice is then stored under ad-theme
 * and applied before paint on the next load by the head script in app/layout.tsx.
 *
 * The label is chosen in CSS through the dark: variant, which reads the same rule as the tokens (data-theme first,
 * then the system setting), so the server render is already right and a system change needs no listener. The hidden
 * label is display: none, so the accessible name is always the visible one.
 */
export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const chosen = root.getAttribute(THEME_ATTRIBUTE);
    const showingDark = chosen ? chosen === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    const next: Theme = showingDark ? 'light' : 'dark';
    root.setAttribute(THEME_ATTRIBUTE, next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be blocked (private windows, cleared site data): the theme still applies for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        // Set as the brand's text link at rest (Phase 2.7 review: in the footer's legal row, plain ink in the button
        // style read as a stray label): small, so it is one size with the company line, green-700 with its 1px
        // underline 3px below, which turns brass-600 on hover and on press, as every link's does.
        'small inline-flex min-h-touch-target cursor-pointer items-center whitespace-nowrap bg-transparent p-0 font-medium text-green-700',
        'underline decoration-current decoration-1 underline-offset-[3px] hover:decoration-brass-600 active:decoration-brass-600',
        // The press, as the Button's link form: 0.97 over 120ms on cubic-bezier(0.23, 1, 0.32, 1) on pointer-down
        // (Phase 3, item 7 of Dan's brief, 2 Dec 2026), so a tap answers on touch, where there is no hover. No scale
        // under reduced motion; the brass-600 underline still shows the press.
        '[transition:text-decoration-color_var(--duration-colour)_var(--motion-ease-out),transform_var(--motion-press-duration)_var(--motion-ease-out)]',
        'motion-safe:active:scale-[0.97] motion-reduce:transition-none [-webkit-tap-highlight-color:transparent]',
        className,
      )}
    >
      <span className="dark:hidden">Dark theme</span>
      <span className="hidden dark:inline">Light theme</span>
    </button>
  );
}
