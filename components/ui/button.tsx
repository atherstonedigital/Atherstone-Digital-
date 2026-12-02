import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

// The shadcn/ui Button, restyled to docs/brand/components/Button. Three forms and nothing else: primary for the one
// action a page region wants, secondary for the alternative beside it, and the text link. shadcn's own look never
// shows: no ring utilities, no outline-none, no pointer-events-none on disabled.
//
// Every form presses to 0.97 over 120ms on cubic-bezier(0.23, 1, 0.32, 1) on pointer-down and returns on release
// (:active), so the press is felt before anything navigates (brand book: respond on press; Phase 3, item 7 of Dan's
// brief, 2 Dec 2026, which took it from 0.98 over 80ms). It is a CSS transition on transform, so a release part-way
// reverses it from wherever it is: the press is cancellable and nothing queues. iOS Safari only fires :active when the
// document has a touchstart listener; the site shell adds one (components/site/PressFeedback.tsx). The 120ms and the
// easing are --motion-press-duration and --motion-ease-out (app/globals.css, Phase 3 motion).
//
// Reduced motion (Phase 2.5 step 5: "removing the lift and the scale, keeping the border and underline changes"):
// no transitions and no scale. The press then shows as the deeper tone each form already takes on press: green-700
// on the primary, the ink border on the secondary, the brass-600 underline on the text link.
//
// Phase 2.7, step 8 (the owner's brief: hover is one thing, not three): the text link stays green-700 with its 1px
// underline 3px below; on hover (and on press) the underline turns brass-600 over 150ms. Nothing moves on hover; the
// press is not hover and stays.
const buttonVariants = cva(
  [
    'button inline-flex cursor-pointer items-center justify-center gap-space-2 whitespace-nowrap border border-transparent no-underline',
    // Colour and border answer in 150ms; the press answers in 120ms (Phase 3, item 7). Transform and colour only,
    // never layout.
    '[transition:background-color_var(--duration-colour)_var(--motion-ease-out),border-color_var(--duration-colour)_var(--motion-ease-out),transform_var(--motion-press-duration)_var(--motion-ease-out)]',
    'motion-safe:active:scale-[0.97]',
    // The brand focus ring, set here as well as globally so the button keeps it wherever it is placed.
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
    // Disabled: 40% opacity, cursor default, no press. aria-disabled is the form's "Sending" state: the button keeps
    // keyboard focus, which a disabled button would drop to the body. The form ignores the second submit.
    'disabled:cursor-default disabled:opacity-40 disabled:active:scale-100',
    'aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:active:scale-100',
    'motion-reduce:transition-none',
    '[-webkit-tap-highlight-color:transparent] [&_svg]:pointer-events-none [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        // green-900 fill, on-green text, radius-md. Hover and pressed green-700; never while disabled.
        primary: [
          'rounded-radius-md bg-green-900 text-on-green hover:bg-green-700 active:bg-green-700',
          'disabled:bg-green-900 aria-disabled:bg-green-900',
        ],
        // Transparent, 1px rule-strong border (3:1 on paper), ink text, radius-sm. Hover: the border becomes ink.
        secondary: [
          'rounded-radius-sm border-rule-strong bg-transparent text-ink hover:border-ink active:border-ink',
          'disabled:border-rule-strong aria-disabled:border-rule-strong',
        ],
        // green-700, weight 500, underlined at 1px with a 3px offset; on hover the underline turns brass-600 (Phase 2.7,
        // step 8). The text colour never changes.
        link: [
          'border-0 bg-transparent font-medium text-green-700 underline decoration-1 underline-offset-[3px] hover:decoration-brass-600 active:decoration-brass-600',
          '[transition:text-decoration-color_var(--duration-colour)_var(--motion-ease-out),transform_var(--motion-press-duration)_var(--motion-ease-out)]',
          'disabled:decoration-current aria-disabled:decoration-current',
        ],
      },
      size: {
        // The brand's one button size: space-3 by space-6 padding, 44px minimum height.
        default: 'min-h-touch-target px-space-6 py-space-3',
        // The same, full width: the hero buttons, the drawer button and the form button below 720px (Phase 1).
        block: 'min-h-touch-target w-full px-space-6 py-space-3',
        // A 44px square for the functional icons (menu, close), as Phase 1's menu toggle: use with secondary.
        icon: 'size-touch-target p-0',
      },
    },
    // There is no band form. On the green band the primary's green-900 fill is the band's own colour in the light
    // theme, and the Button README rules out the alternative, a white fill. So a button never sits straight on the
    // band: the band seats its actions on a paper-raised panel (formPanelClasses('band'), see CTABand), where the
    // standard forms apply, as Phase 1's contact band seats its form.
    compoundVariants: [
      // The text link has no box: no padding and no minimum height, so it sits on the line like the preview. A
      // 44px-tall hit area is drawn by ::after instead, so the target meets 44px without changing the layout.
      {
        variant: 'link',
        className:
          'relative min-h-0 p-0 after:absolute after:inset-x-0 after:top-1/2 after:h-touch-target after:-translate-y-1/2',
      },
    ],
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the child element (a link) with the button's styles instead of a <button>. */
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
