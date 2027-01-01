import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, CircleAlert, Minus, X, } from 'lucide-react';
/**
 * Icons the design system's own components use. Components refer to them only by name,
 * so a product can replace them through `IconProvider`.
 * Adding a name: add it here with its Lucide default and document it in docs/components/icon.md.
 */
export const defaultIcons = {
    check: Check,
    minus: Minus,
    close: X,
    error: CircleAlert,
    chevronDown: ChevronDown,
    chevronLeft: ChevronLeft,
    chevronRight: ChevronRight,
    arrowRight: ArrowRight,
    arrowUpRight: ArrowUpRight,
};
