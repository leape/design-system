import * as PopoverPrimitive from '@radix-ui/react-popover';
import {
  createContext,
  use,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type PointerEvent,
} from 'react';
import { cx } from '../lib/cx.js';
import { layer } from '../lib/layer.js';
import { devError } from '../lib/dev.js';
import { HOVER_CLOSE_DELAY, HOVER_OPEN_DELAY } from '../lib/hover.js';

/**
 * `modal` is left out: Radix then locks scrolling with an injected `<style>` element, which a
 * strict CSP blocks. Use Dialog for modal content.
 */
export type PopoverProps = Omit<PopoverPrimitive.PopoverProps, 'modal'> & {
  /**
   * Also opens while the mouse is over the trigger. A click keeps it open, the next click closes
   * it. Touch and keyboard still press the trigger.
   */
  openOnHover?: boolean | undefined;
};
export type PopoverTriggerProps = ComponentPropsWithRef<typeof PopoverPrimitive.Trigger>;
export type PopoverAnchorProps = ComponentPropsWithRef<typeof PopoverPrimitive.Anchor>;
export type PopoverContentProps = ComponentPropsWithRef<typeof PopoverPrimitive.Content>;
export type PopoverCloseProps = ComponentPropsWithRef<typeof PopoverPrimitive.Close>;

/**
 * Non-modal surface next to its trigger, opened on click or tap (Radix Popover).
 * Controlled via `open`/`onOpenChange` or uncontrolled.
 */
export function Popover({ openOnHover = false, ...props }: PopoverProps) {
  return openOnHover ? <HoverPopover {...props} /> : <PopoverPrimitive.Root {...props} />;
}

interface HoverContextValue {
  /** Open because of the mouse only, not clicked or used yet */
  isHovering: () => boolean;
  /** False once a click or focus has kept the popover open, also while it closes */
  openedByHover: () => boolean;
  enterTrigger: (trigger: Element) => void;
  enterContent: () => void;
  leave: () => void;
  /** From now on only a click, Escape or a click outside closes the popover */
  pin: () => void;
}

const HoverContext = createContext<HoverContextValue | null>(null);

function HoverPopover({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...props
}: Omit<PopoverProps, 'openOnHover'>) {
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  const byHover = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const setOpen = (next: boolean) => {
    setOpenState(next);
    onOpenChange?.(next);
  };
  const isHovering = () => open && byHover.current;

  const hover: HoverContextValue = {
    isHovering,
    openedByHover: () => byHover.current,
    enterTrigger: (trigger) => {
      clearTimeout(timer.current);
      if (open) return;
      timer.current = setTimeout(() => {
        // Do not cover a popover that is in use
        const inUse = document.activeElement?.closest('.ds-popover');
        if (inUse && !inUse.contains(trigger)) return;
        byHover.current = true;
        setOpen(true);
      }, HOVER_OPEN_DELAY);
    },
    enterContent: () => {
      if (open) clearTimeout(timer.current);
    },
    leave: () => {
      clearTimeout(timer.current);
      if (isHovering()) timer.current = setTimeout(() => setOpen(false), HOVER_CLOSE_DELAY);
    },
    pin: () => {
      clearTimeout(timer.current);
      byHover.current = false;
    },
  };

  return (
    <HoverContext value={hover}>
      <PopoverPrimitive.Root
        {...props}
        open={open}
        onOpenChange={(next) => {
          clearTimeout(timer.current);
          if (next) byHover.current = false;
          setOpen(next);
        }}
      />
    </HoverContext>
  );
}

const isMouse = (event: PointerEvent) => event.pointerType === 'mouse';

/** Toggles the popover. Use `asChild` to render a DS Button or IconButton. */
export function PopoverTrigger({
  className,
  onClick,
  onPointerEnter,
  onPointerLeave,
  ...props
}: PopoverTriggerProps) {
  const hover = use(HoverContext);
  return (
    <PopoverPrimitive.Trigger
      className={cx('ds-popover-trigger', className)}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || !hover?.isHovering()) return;
        // Radix would close it; the first click keeps it open and then acts like any click
        event.preventDefault();
        hover.pin();
        const contentId = event.currentTarget.getAttribute('aria-controls');
        if (contentId) document.getElementById(contentId)?.focus();
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (isMouse(event) && event.buttons === 0) hover?.enterTrigger(event.currentTarget);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (isMouse(event)) hover?.leave();
      }}
    />
  );
}

/** Optional: positions the popover at this element instead of the trigger. */
export function PopoverAnchor(props: PopoverAnchorProps) {
  return <PopoverPrimitive.Anchor {...props} />;
}

/**
 * Popover surface without arrow, rendered in a portal. Placed below the trigger by default.
 * Needs `aria-label` or `aria-labelledby`.
 */
export function PopoverContent({
  side = 'bottom',
  sideOffset = 8,
  collisionPadding = 8,
  className,
  onOpenAutoFocus,
  onCloseAutoFocus,
  onPointerEnter,
  onPointerLeave,
  onPointerDownCapture,
  onFocusCapture,
  ...props
}: PopoverContentProps) {
  const hover = use(HoverContext);
  if (!props['aria-label']?.trim() && !props['aria-labelledby']) {
    devError('PopoverContent needs `aria-label` or `aria-labelledby` as its accessible name.');
  }
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        side={side}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        {...layer}
        className={cx('ds-popover', className)}
        {...props}
        onOpenAutoFocus={(event) => {
          onOpenAutoFocus?.(event);
          // The mouse only passes by: leave focus where it is
          if (hover?.openedByHover()) event.preventDefault();
        }}
        onCloseAutoFocus={(event) => {
          onCloseAutoFocus?.(event);
          if (hover?.openedByHover()) event.preventDefault();
        }}
        onPointerEnter={(event) => {
          onPointerEnter?.(event);
          if (isMouse(event)) hover?.enterContent();
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          if (isMouse(event)) hover?.leave();
        }}
        onPointerDownCapture={(event) => {
          onPointerDownCapture?.(event);
          hover?.pin();
        }}
        onFocusCapture={(event) => {
          onFocusCapture?.(event);
          hover?.pin();
        }}
      />
    </PopoverPrimitive.Portal>
  );
}

/** Closes the popover. Use `asChild` to render a DS Button or IconButton. */
export function PopoverClose({ className, ...props }: PopoverCloseProps) {
  return <PopoverPrimitive.Close className={cx('ds-popover-close', className)} {...props} />;
}
