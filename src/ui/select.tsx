import { useEffect, useRef, type ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { useFieldControl } from '../lib/field.js';
import { Icon } from './icon.js';

export type SelectProps = Omit<ComponentPropsWithRef<'select'>, 'multiple' | 'size'> & {
  /** Shown while nothing is chosen; cannot be chosen itself. The value is then `''`. */
  placeholder?: string | undefined;
  /** Marks the value as invalid: sets `aria-invalid` and the destructive border. */
  invalid?: boolean | undefined;
};

/**
 * Choice of one option from a list (native `<select>`, children are `<option>` and `<optgroup>`).
 * `className` and `style` go to the surrounding `ds-select`, everything else to the `<select>`.
 *
 * Not built on Radix Select: it injects `<style>` elements, which a strict CSP blocks.
 */
export function Select({
  placeholder,
  invalid,
  className,
  style,
  children,
  id,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: SelectProps) {
  const field = useFieldControl({ id, invalid, 'aria-describedby': describedBy });
  const rootRef = useRef<HTMLSpanElement>(null);

  // Escape closes only the open list, not a Radix layer around it (Dialog, Sheet, Popover). Radix
  // listens on the document in the capture phase, so the window is the only place before it.
  useEffect(() => {
    if (!globalThis.CSS?.supports?.('selector(select:open)')) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && rootRef.current?.querySelector('select:open')) {
        event.stopPropagation();
      }
    }
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, []);

  // Without a start value the browser would skip the disabled placeholder
  const startsEmpty =
    placeholder !== undefined && props.value === undefined && props.defaultValue === undefined;

  return (
    <span ref={rootRef} className={cx('ds-select', className)} style={style}>
      <select
        className="ds-select-control"
        id={field.id}
        aria-describedby={field['aria-describedby']}
        aria-invalid={field.invalid ? true : ariaInvalid}
        {...props}
        {...(startsEmpty && { defaultValue: '' })}
      >
        {placeholder !== undefined && (
          <option value="" disabled hidden data-placeholder="">
            {placeholder}
          </option>
        )}
        {children}
      </select>
      <Icon name="chevronDown" className="ds-select-icon" />
    </span>
  );
}
