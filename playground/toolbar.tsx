import { useId, useState, type ChangeEvent } from 'react';
import { useMotionLevel } from '../src/motion.js';
import { Label } from '../src/ui/label.js';
import { Select } from '../src/ui/select.js';

const root = document.documentElement;

/** Sets or removes an attribute on <html>; the empty string means "system". */
function setRootAttribute(name: string, value: string): void {
  if (value) root.setAttribute(name, value);
  else root.removeAttribute(name);
}

/** Theme and motion switches. Playground only: products decide how they set these. */
export function Toolbar() {
  const themeId = useId();
  const motionId = useId();
  const [theme, setTheme] = useState(() => root.getAttribute('data-theme') ?? '');
  const [motion, setMotion] = useState(() => root.getAttribute('data-motion') ?? '');
  const level = useMotionLevel();

  function onTheme(event: ChangeEvent<HTMLSelectElement>) {
    setTheme(event.target.value);
    setRootAttribute('data-theme', event.target.value);
  }

  function onMotion(event: ChangeEvent<HTMLSelectElement>) {
    setMotion(event.target.value);
    setRootAttribute('data-motion', event.target.value);
  }

  return (
    <div className="pg-toolbar">
      <div className="pg-field">
        <Label htmlFor={themeId}>Theme</Label>
        <Select id={themeId} value={theme} onChange={onTheme} data-testid="theme-select">
          <option value="">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </Select>
      </div>
      <div className="pg-field">
        <Label htmlFor={motionId}>Motion</Label>
        <Select id={motionId} value={motion} onChange={onMotion} data-testid="motion-select">
          <option value="">System</option>
          <option value="full">full</option>
          <option value="reduced">reduced</option>
          <option value="off">off</option>
        </Select>
      </div>
      <p className="pg-note" aria-live="polite">
        Effective motion level: <strong data-testid="motion-level">{level}</strong>
      </p>
    </div>
  );
}
