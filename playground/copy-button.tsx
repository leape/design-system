import { useState } from 'react';
import { Copy } from '../src/icons.js';
import { cx } from '../src/lib/cx.js';
import { Icon } from '../src/ui/icon.js';
import { IconButton } from '../src/ui/icon-button.js';
import { VisuallyHidden } from '../src/ui/visually-hidden.js';

type CopyButtonProps = {
  label: string;
  source: string;
  className?: string;
  /** Called when the browser refuses clipboard access */
  onFail?: () => void;
};

/** Icon button that copies `source`. */
export function CopyButton({ label, source, className, onFail }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(source);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // No permission or no secure context: the code can still be selected
      onFail?.();
    }
  }

  return (
    <>
      <IconButton
        className={cx('pg-example-action', className)}
        variant="ghost"
        label={`Copy code: ${label}`}
        onClick={onCopy}
      >
        {copied ? <Icon name="check" /> : <Icon as={Copy} />}
      </IconButton>
      <VisuallyHidden role="status">{copied && 'Copied'}</VisuallyHidden>
    </>
  );
}
