import { afterEach, describe, expect, it } from 'vitest';
import { dismissableTooltips } from '../../src/dom/tooltip.js';

function setup() {
  document.body.innerHTML = `
    <span class="ds-tooltip-anchor">
      <button type="button" aria-describedby="tip">Share</button>
      <span class="ds-tooltip" role="tooltip" id="tip">Copies the link</span>
    </span>
    <button type="button">Elsewhere</button>`;
  const anchor = document.querySelector<HTMLElement>('.ds-tooltip-anchor')!;
  const [trigger, other] = document.querySelectorAll('button');
  return { anchor, trigger: trigger!, other: other! };
}

const escape = () =>
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

let stop: (() => void) | undefined;
afterEach(() => {
  stop?.();
  document.body.innerHTML = '';
});

describe('dismissableTooltips', () => {
  it('marks the focused anchor as dismissed on Escape', () => {
    const { anchor, trigger } = setup();
    stop = dismissableTooltips();
    trigger.focus();
    escape();
    expect(anchor).toHaveAttribute('data-dismissed');
  });

  it('ignores other keys and anchors that are neither hovered nor focused', () => {
    const { anchor, trigger, other } = setup();
    stop = dismissableTooltips();
    trigger.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(anchor).not.toHaveAttribute('data-dismissed');
    other.focus();
    escape();
    expect(anchor).not.toHaveAttribute('data-dismissed');
  });

  it('resets once focus leaves the anchor', async () => {
    const { anchor, trigger, other } = setup();
    stop = dismissableTooltips();
    trigger.focus();
    escape();
    other.focus();
    await Promise.resolve();
    expect(anchor).not.toHaveAttribute('data-dismissed');
  });

  it('stops listening after cleanup', () => {
    const { anchor, trigger } = setup();
    dismissableTooltips()();
    trigger.focus();
    escape();
    expect(anchor).not.toHaveAttribute('data-dismissed');
  });
});
