import { CalendarDays, ChartColumn, House, Plus, Settings, X } from '../src/icons.js';
import { Icon } from '../src/ui/icon.js';

// Playground short names for Lucide icons from the default set (src/icons.ts).
export function PlusIcon() {
  return <Icon as={Plus} />;
}
export function HomeIcon() {
  return <Icon as={House} />;
}
export function CalendarIcon() {
  return <Icon as={CalendarDays} />;
}
export function ChartIcon() {
  return <Icon as={ChartColumn} />;
}
export function SettingsIcon() {
  return <Icon as={Settings} />;
}
export function CloseIcon() {
  return <Icon as={X} />;
}
