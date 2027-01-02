/**
 * Hover for native popovers (`.ds-popover` with the `popover` attribute), framework-free.
 * Buttons with `popovertarget` and `data-popover-hover` also open their popover while the mouse is
 * over them. A click keeps it open, the next click closes it. Touch and keyboard are left to the
 * browser: they open the popover by pressing the button.
 */
import { HOVER_CLOSE_DELAY, HOVER_OPEN_DELAY } from '../lib/hover.js';

const TRIGGER = 'button[popovertarget][data-popover-hover]';

type Timer = ReturnType<typeof setTimeout>;
interface HoverState {
  trigger: HTMLButtonElement;
  closing?: Timer | undefined;
}

function popoverOf(trigger: HTMLButtonElement): HTMLElement | null {
  return trigger.ownerDocument.getElementById(trigger.getAttribute('popovertarget') ?? '');
}

/** Elements that take focus when the popover opens, the surface itself included. */
function autofocusElements(popover: HTMLElement): HTMLElement[] {
  const inside = [...popover.querySelectorAll<HTMLElement>('[autofocus]')];
  return popover.hasAttribute('autofocus') ? [popover, ...inside] : inside;
}

/** Opens next to the trigger and leaves focus where it is: the mouse only passes by. */
function showWithoutFocus(popover: HTMLElement, trigger: HTMLButtonElement): void {
  const elements = autofocusElements(popover);
  for (const element of elements) element.removeAttribute('autofocus');
  popover.showPopover({ source: trigger });
  for (const element of elements) element.setAttribute('autofocus', '');
}

/**
 * Enables hover for the marked buttons in `root` (default: the whole document), including buttons
 * added later. Call once; returns a function that removes the listeners. Does nothing in browsers
 * that cannot place the popover next to its button; there it opens on click only.
 */
export function hoverPopovers(root: Document | HTMLElement = document): () => void {
  if (!globalThis.CSS?.supports('position-area: block-end')) return () => {};

  const doc = root instanceof Document ? root : root.ownerDocument;
  /** Popovers opened by hover that no click or focus has pinned yet */
  const hovering = new Map<HTMLElement, HoverState>();
  let hovered: HTMLButtonElement | null = null;
  let opening: Timer | undefined;

  const triggerAt = (target: EventTarget | null): HTMLButtonElement | null => {
    if (!(target instanceof Element)) return null;
    const trigger = target.closest<HTMLButtonElement>(TRIGGER);
    return trigger && root.contains(trigger) ? trigger : null;
  };

  /** From now on only a click, Escape or a click outside closes the popover. */
  const pin = (popover: HTMLElement) => {
    clearTimeout(hovering.get(popover)?.closing);
    hovering.delete(popover);
  };

  /** Opening would close a popover that the user opened on purpose. */
  const wouldClosePinned = (trigger: HTMLButtonElement) =>
    [...doc.querySelectorAll<HTMLElement>('[popover]:popover-open')].some(
      (open) => open.popover === 'auto' && !hovering.has(open) && !open.contains(trigger),
    );

  const open = (trigger: HTMLButtonElement) => {
    const popover = popoverOf(trigger);
    if (!popover?.isConnected || trigger.disabled || popover.matches(':popover-open')) return;
    if (wouldClosePinned(trigger)) return;
    showWithoutFocus(popover, trigger);
    hovering.set(popover, { trigger });
  };

  /** Pointer is now over `target`; `null` once it has left the page. */
  const moveTo = (target: Element | null, pressed: boolean) => {
    for (const [popover, state] of hovering) {
      if (target && (popover.contains(target) || state.trigger.contains(target))) {
        clearTimeout(state.closing);
        state.closing = undefined;
      } else {
        state.closing ??= setTimeout(() => popover.hidePopover(), HOVER_CLOSE_DELAY);
      }
    }
    const trigger = triggerAt(target);
    // After Escape the popover stays closed until the pointer has left the button
    if (trigger === hovered) return;
    hovered = trigger;
    clearTimeout(opening);
    if (trigger && !pressed) opening = setTimeout(() => open(trigger), HOVER_OPEN_DELAY);
  };

  const onPointerOver = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    moveTo(event.target instanceof Element ? event.target : null, event.buttons !== 0);
  };
  const onPointerOut = (event: PointerEvent) => {
    if (event.pointerType === 'mouse' && !event.relatedTarget) moveTo(null, false);
  };

  const onClick = (event: MouseEvent) => {
    const trigger = triggerAt(event.target);
    if (!trigger) return;
    clearTimeout(opening);
    const popover = popoverOf(trigger);
    if (!popover || !hovering.has(popover)) return;
    // The browser would close it; the first click keeps it open and then acts like any click
    event.preventDefault();
    pin(popover);
    autofocusElements(popover)[0]?.focus();
  };
  const onUseInside = (event: Event) => {
    for (const popover of hovering.keys()) {
      if (event.target instanceof Node && popover.contains(event.target)) pin(popover);
    }
  };
  const onBeforeToggle = (event: Event) => {
    if ((event as ToggleEvent).newState === 'closed') pin(event.target as HTMLElement);
  };

  const listeners = new AbortController();
  const options = { capture: true, signal: listeners.signal };
  doc.addEventListener('pointerover', onPointerOver, options);
  doc.addEventListener('pointerout', onPointerOut, options);
  doc.addEventListener('click', onClick, options);
  doc.addEventListener('pointerdown', onUseInside, options);
  doc.addEventListener('focusin', onUseInside, options);
  doc.addEventListener('beforetoggle', onBeforeToggle, options);

  return () => {
    listeners.abort();
    clearTimeout(opening);
    for (const popover of [...hovering.keys()]) popover.hidePopover();
    for (const popover of [...hovering.keys()]) pin(popover);
  };
}
