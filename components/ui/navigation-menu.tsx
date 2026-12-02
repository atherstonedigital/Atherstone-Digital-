import * as React from 'react';
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu';
import { cva } from 'class-variance-authority';
import { ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils';

// The shadcn/ui NavigationMenu (new-york, on Radix), restyled to docs/brand for the two nav dropdowns, Services and
// Sectors. Radix supplies the behaviour: hover intent on a mouse, click or Enter to toggle, arrow keys between the top
// items, ArrowDown into an open panel, Escape to close and return focus to the trigger.
//
// Two shadcn parts are left out. NavigationMenuViewport renders every panel in one shared box that animates its width
// and height, and NavigationMenuIndicator slides a marker by animating width and position: both animate layout
// properties, which the brand forbids (and Dan's Phase 3 brief keeps to transform, opacity and clip-path). Without a
// viewport, Radix renders each panel in place, so it hangs under its own trigger, as Phase 1's did.

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Root
    ref={ref}
    // Root renders the <nav> landmark (Radix labels it "Main" unless aria-label says otherwise). It stretches to its
    // parent's height so each item does, and a panel at top-full hangs from the bottom of the bar.
    className={cn('relative flex items-stretch', className)}
    {...props}
  >
    {children}
  </NavigationMenuPrimitive.Root>
));
NavigationMenu.displayName = NavigationMenuPrimitive.Root.displayName;

const NavigationMenuList = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.List
    ref={ref}
    className={cn('flex h-full list-none items-stretch gap-space-4', className)}
    {...props}
  />
));
NavigationMenuList.displayName = NavigationMenuPrimitive.List.displayName;

const NavigationMenuItem = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Item>
>(({ className, ...props }, ref) => (
  // relative: the item is the panel's containing block. The trigger or link sits centred in the item's full height.
  <NavigationMenuPrimitive.Item ref={ref} className={cn('relative flex items-center', className)} {...props} />
));
NavigationMenuItem.displayName = NavigationMenuPrimitive.Item.displayName;

/**
 * A top-level nav control: a dropdown trigger, or a link styled to match one (shadcn's navigationMenuTriggerStyle). Ink
 * in the button style at weight 500, a 44px target, a 1px underline 3px below that draws in brass-600 on hover and on
 * press, as every link's does (Phase 2.7, step 8, and its review: hover is one thing). The current page, or the section
 * a dropdown leads to, is marked by aria-current with a 2px brass-600 underline instead of a colour change (brand book,
 * States). The brass rule comes after hover in the stylesheet, so it holds on hover.
 */
const navigationMenuTriggerStyle = cva([
  // A 44px target both ways: min-w-touch-target holds "About" (43px of text) to 44 (Phase 3, item 13).
  'button inline-flex min-h-touch-target min-w-touch-target cursor-pointer items-center justify-center gap-space-1 whitespace-nowrap bg-transparent p-0 font-medium text-ink',
  'underline decoration-transparent decoration-1 underline-offset-[3px]',
  // The underline draws on hover and on press, so a tap answers on touch (Phase 3 review).
  'transition-[text-decoration-color] duration-colour ease-[var(--motion-ease-out)] hover:decoration-brass-600 active:decoration-brass-600 motion-reduce:transition-none',
  'aria-[current=page]:decoration-brass-600 aria-[current=page]:decoration-2',
  'aria-[current=true]:decoration-brass-600 aria-[current=true]:decoration-2',
]);

const NavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Trigger ref={ref} className={cn(navigationMenuTriggerStyle(), 'group', className)} {...props}>
    {children}
    {/* The chevron turns at once: the brand animates colour, the press and the drawer, nothing else. */}
    <ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" className="shrink-0 group-data-[state=open]:rotate-180" />
  </NavigationMenuPrimitive.Trigger>
));
NavigationMenuTrigger.displayName = NavigationMenuPrimitive.Trigger.displayName;

const NavigationMenuContent = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Content
    ref={ref}
    // The dropdown panel: paper-raised, a rule border, radius-0, as wide as its longest link. Its top edge sits on the
    // bottom of the item, so in the nav bar it hangs from the bar's own hairline.
    //
    // Phase 3, item 5 (Dan's brief, 2 Dec 2026, approved over the brand book's no-shadow and no-motion rules): a soft
    // shadow (--shadow-dropdown in app/globals.css, from the ink and paper tokens), and the panel grows in from its
    // top-left corner, opacity from 0 and scale from 0.97, over 150ms, and shrinks back over 100ms, on
    // cubic-bezier(0.23, 1, 0.32, 1). Radix keeps the closing panel mounted until its exit animation ends (Presence
    // reads the animation on data-state closed), and the out keyframes fill forwards, so it never flashes back before it
    // goes. Transform and opacity only, inside motion-safe: under reduced motion it opens and closes at once.
    className={cn(
      'absolute left-0 top-full z-dropdown w-max border border-rule bg-paper-raised py-space-2 text-ink',
      'origin-top-left [box-shadow:var(--shadow-dropdown)]',
      'motion-safe:data-[state=open]:animate-[motion-panel-in_150ms_var(--motion-ease-out)]',
      'motion-safe:data-[state=closed]:animate-[motion-panel-out_100ms_var(--motion-ease-out)_forwards]',
      className,
    )}
    {...props}
  />
));
NavigationMenuContent.displayName = NavigationMenuPrimitive.Content.displayName;

const NavigationMenuLink = NavigationMenuPrimitive.Link;

/**
 * A link inside a dropdown panel: a 44px row in body at weight 500, padded space-4, so its text lines up with the
 * trigger's when the panel is offset left by space-4 plus its 1px border. Same underline and aria-current marking as
 * the top-level links.
 */
const navigationMenuPanelLinkStyle = cva([
  'body flex min-h-touch-target items-center whitespace-nowrap px-space-4 font-medium text-ink',
  'underline decoration-transparent decoration-1 underline-offset-[3px]',
  'transition-[text-decoration-color] duration-colour ease-[var(--motion-ease-out)] hover:decoration-brass-600 active:decoration-brass-600 motion-reduce:transition-none',
  'aria-[current=page]:decoration-brass-600 aria-[current=page]:decoration-2',
]);

export {
  navigationMenuTriggerStyle,
  navigationMenuPanelLinkStyle,
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
};
