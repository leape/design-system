# Design Document

## Overview

Das DS ist ein React-Paket mit drei Teilen:

1. **Tokens** (`styles/tokens.css`): semantische Farben hell/dunkel, Typografie, Abstände, Radien, Fokus, Höhen, Motion
2. **Komponenten** (`ui/<komponente>`): React-Komponenten auf Radix-Basis, gestylt über `ds-*`-Klassen in `styles/components.css`
3. **Motion-Hilfe** (`motion`): `motionLevel()` und `useMotionLevel()` zum Auslesen der wirksamen Bewegungsstufe

Es gibt kein Tailwind, keine CSS-in-JS-Bibliothek und keine Laufzeit-Styles. Produkte laden `tokens.css` und `components.css` einmal und danach ihre eigenen Styles.

### Abgrenzung (Requirement 1)

```mermaid
flowchart LR
  subgraph DS["@leape/design-system"]
    T[Tokens: neutral, semantisch]
    C[Komponenten: Button, Pill, Tabs, TabBar, Sheet …]
    M[Motion-Tokens + motionLevel]
  end
  subgraph P["Produkt (z. B. Tides)"]
    PT[Produkt-Theme: Modulfarben, Paletten, Token-Overrides]
    PL[Produkt-Layout: Screens, Navigation, Einsatz der Komponenten]
    PV[Produkt-Visualisierungen: z. B. Welle]
  end
  T --> PT
  C --> PL
  M --> PV
  PT -->|"--ds-tone, Token-Overrides"| C
```

- Das DS weiß nichts über Module, Stimmungen oder Screens.
- Produkte färben Komponenten über `--ds-tone` / `--ds-tone-foreground` (oder die Prop `tone`, die nur diese Variablen setzt).
- Produkte überschreiben semantische Tokens global (`:root { --background: … }`) oder lokal in einem Bereich.

## Architecture

### Repo-Struktur

```
design-system/
  package.json                 # "@leape/design-system", exports, peerDependencies
  src/
    ui/
      button.tsx  icon-button.tsx  input.tsx  textarea.tsx  label.tsx
      pill.tsx  switch.tsx  radio-group.tsx  select.tsx
      tabs.tsx  segmented-control.tsx  tab-bar.tsx
      dialog.tsx  sheet.tsx  toast.tsx  card.tsx  collapsible.tsx  visually-hidden.tsx
    motion.ts                  # motionLevel(), useMotionLevel()
    utils.ts                   # cx(), Slot-Hilfen
  styles/
    tokens.css                 # Grundwerte + semantische Tokens + Motion
    components.css             # @import "./tokens.css" + ds-* Komponenten
  playground/                  # Vite-App, nicht im Paket
    index.html  main.tsx  pages/*.tsx  csp.html
  tests/                       # Vitest + Testing Library + axe, Kontrast-Test
  licenses/ LICENSE  SHADCN-LICENSE  MDK-NOTICE.md
  dist/                        # gebaut, im Release-Tag enthalten
  CHANGELOG.md
```

### Exporte

```json
{
  "name": "@leape/design-system",
  "type": "module",
  "sideEffects": ["*.css"],
  "exports": {
    "./ui/*": { "types": "./dist/ui/*.d.ts", "import": "./dist/ui/*.js" },
    "./motion": { "types": "./dist/motion.d.ts", "import": "./dist/motion.js" },
    "./styles/tokens.css": "./styles/tokens.css",
    "./styles/components.css": "./styles/components.css"
  },
  "peerDependencies": { "react": "^19", "react-dom": "^19" }
}
```

### Auslieferung und Pinning (Requirement 8)

- Build mit `tsc` (ES-Module + `.d.ts`) nach `dist/`. CSS wird unverändert ausgeliefert.
- **Entscheidung:** `dist/` wird nur in Release-Tags eingecheckt. Ein Release-Skript baut, committet `dist/` auf einem Release-Commit und setzt den Tag. `main` bleibt ohne Build-Artefakte (`dist/` in `.gitignore`, im Release-Commit mit `git add -f`). Grund: Installation per Git-Tag funktioniert ohne Build beim Konsumenten und ohne Dev-Abhängigkeiten in dessen CI.
- Konsumenten binden `"@leape/design-system": "github:leape/design-system#v0.1.0"`; die Lock-Datei hält den Commit fest.
- Solange das Repo privat ist, braucht die CI des Konsumenten Lesezugriff (Deploy-Key oder fine-grained Token).

## Components and Interfaces

### Tokens

```css
/* styles/tokens.css (Auszug) */
:root {
  /* Grundwerte: neutrale, kühle Zink-Skala */
  --ds-gray-50: 0 0% 98%;  --ds-gray-100: 240 4.8% 95.9%;  /* … bis 950 */

  /* Semantisch, hell */
  --background: 0 0% 100%;      --foreground: 240 10% 3.9%;
  --muted: 240 4.8% 95.9%;      --muted-foreground: 240 3.8% 46.1%;
  --primary: 240 5.9% 10%;      --primary-foreground: 0 0% 98%;
  --border: 240 5.9% 90%;       --input: 240 5.9% 90%;   --ring: 240 5.9% 10%;
  /* … card, popover, secondary, accent, destructive */

  /* Akzent-Schnittstelle: Standard neutral */
  --ds-tone: var(--foreground);
  --ds-tone-foreground: var(--background);

  /* Typografie */
  --ds-font-sans: ui-sans-serif, system-ui, sans-serif;
  --ds-text-xs: .75rem; --ds-text-sm: .875rem; --ds-text-base: 1rem;
  --ds-text-lg: 1.125rem; --ds-text-xl: 1.25rem; --ds-text-2xl: 1.5rem; --ds-text-3xl: 2rem;
  --ds-weight-regular: 400; --ds-weight-medium: 500; --ds-weight-semibold: 600; --ds-weight-heading: 650;
  --ds-tracking-tight: -.025em; --ds-tracking-tighter: -.04em;

  /* Raum, Form, Höhen */
  --ds-space-1: .25rem; /* … --ds-space-12: 3rem */
  --radius: .5rem; --ds-radius-sm: calc(var(--radius) - 4px); --ds-radius-md: calc(var(--radius) - 2px);
  --ds-radius-lg: calc(var(--radius) + 4px); --ds-radius-full: 9999px;
  --ds-control-sm: 2.25rem; --ds-control-md: 2.75rem; --ds-control-lg: 3.25rem;

  /* Motion (aus MDK übernommen, siehe licenses/MDK-NOTICE.md) */
  --ds-duration-fast: 160ms; --ds-duration-moderate: 280ms; --ds-duration-slow: 420ms;
  --ds-ease-standard: cubic-bezier(.42, 0, .58, 1);
  --ds-ease-spring: linear(0, .13 8%, .38 20%, .7 37%, .91 53%, 1.035 72%, 1.025 83%, 1 100%);
  --ds-reveal-distance: .75rem; --ds-reveal-blur: 7px; --ds-stagger: 40ms;
}
.dark, :root[data-theme="dark"] { /* semantische Werte dunkel */ }
@media (prefers-color-scheme: dark) {
  :root:not(.light):not(.dark):not([data-theme]) { /* semantische Werte dunkel */ }
}
```

- Komponenten verwenden ausschließlich semantische Tokens, nie Grundwerte direkt.
- Für Browser ohne `linear()` setzt eine `@supports not (transition-timing-function: linear(0, 1))`-Regel `--ds-ease-spring` auf eine kubische Kurve mit leichtem Überschwingen (offener Punkt 1).

### Bewegungsstufen (Requirement 4)

```css
/* reduced: explizit gesetzt … */
:root[data-motion="reduced"] {
  --ds-reveal-distance: 0; --ds-reveal-blur: 0px;   /* keine Bewegung im Raum, nur Deckkraft */
  --ds-ease-spring: var(--ds-ease-standard);        /* keine Federn */
}
/* … oder aus der Systemeinstellung, solange das Produkt nichts setzt */
@media (prefers-reduced-motion: reduce) {
  :root:not([data-motion]) {
    --ds-reveal-distance: 0; --ds-reveal-blur: 0px;
    --ds-ease-spring: var(--ds-ease-standard);
  }
}
/* off: keine Animationen */
:root[data-motion="off"] { --ds-duration-fast: 0ms; --ds-duration-moderate: 0ms; --ds-duration-slow: 0ms; }
/* full: keine Regel nötig; data-motion="full" überstimmt die Systemeinstellung (Requirement 4.5) */
```

```ts
// src/motion.ts
export type MotionLevel = 'full' | 'reduced' | 'off';
export function motionLevel(root = document.documentElement): MotionLevel; // data-motion → sonst prefers-reduced-motion
export function useMotionLevel(): MotionLevel;                              // reagiert auf Attribut- und Media-Änderungen
```

### Komponenten (Requirement 5)

| Komponente | Basis | Wichtige Props | Akzent |
|---|---|---|---|
| Button | `button` / Slot | `variant`, `size`, `asChild` | – |
| IconButton | Button | `label` (Pflicht, wird `aria-label`) | – |
| Input, Textarea | nativ | Standard-Props, `invalid` | – |
| Label | Radix Label | – | – |
| Pill | Radix Toggle | `pressed`, `onPressedChange`, `appearance: 'outline' \| 'filled'`, `tone` | ja |
| Switch | Radix Switch | – | – |
| RadioGroup | Radix RadioGroup | – | – |
| Select | Radix Select | – | – |
| Tabs | Radix Tabs | – | – |
| SegmentedControl | Radix ToggleGroup (single) | `value`, `onValueChange`, `items` | – |
| TabBar | `nav` + Liste | `items: { id, label, icon?, href? }[]`, `activeId`, `asChild` für Links | – |
| Dialog | Radix Dialog | – | – |
| Sheet | Radix Dialog | `side: 'bottom'` (v0.1 nur unten) | – |
| Toast | Radix Toast | `duration`, `action` | – |
| Card | `div` | – | – |
| Collapsible | Radix Collapsible | – | – |
| VisuallyHidden | Radix VisuallyHidden | – | – |

- **Pill:** Höhe `--ds-control-md`, Radius `--ds-radius-full`, Breite nach Inhalt. `outline`: Rahmen 1,5 px in `--ds-tone`, Hintergrund `--background`; bei `pressed` gefüllt mit `--ds-tone`, Text `--ds-tone-foreground`. `filled`: immer gefüllt, `pressed` zusätzlich mit Häkchen bzw. stärkerem Gewicht (Requirement 6.3). Die Prop `tone` setzt nur `style={{ '--ds-tone': …, '--ds-tone-foreground': … }}`.
- **TabBar:** fest am unteren Rand als Option des Produkts (Positionierung über Produkt-Layout), Safe-Area unten, aktiver Eintrag mit `aria-current="page"` und zweitem Merkmal. Darstellung (Icons, nur Text, Indikator) über Variante `appearance: 'text' | 'icon-text'`.
- **SegmentedControl:** Indikator gleitet mit `--ds-ease-spring` zum aktiven Element (nur bei `full`).
- **Sheet:** gleitet von unten mit `--ds-duration-moderate`; bei `reduced` nur Einblenden; Griff oben, Safe-Area unten.

### CSS-Konventionen

- Klassen: `ds-<komponente>`, Varianten `ds-<komponente>--<variante>`, Teile `ds-<komponente>-<teil>`. Zustände über Attribute (`[data-state]`, `[aria-pressed]`, `[aria-current]`).
- Basis-Selektoren in `:where()`, damit Produkt-Regeln mit einer Klasse gewinnen (Requirement 1.4).
- Keine Schatten außer `0 1px 2px` für schwebende Elemente; Trennung über `--border`.

### CSP (Requirement 7)

- Die Scroll-Sperre von Radix Dialog (`react-remove-scroll`) fügt ein `<style>`-Element ein. Task 3 prüft das unter strikter CSP. Erwarteter Ausweg: eigene Scroll-Sperre über eine Klasse `ds-scroll-locked` auf `html` (`overflow: hidden`, `overscroll-behavior: none`) und Radix mit `modal` plus deaktivierter interner Sperre, falls die Version das erlaubt; sonst Dokumentation der Lockerung `style-src 'self' 'unsafe-inline'`.
- `playground/csp.html` setzt die CSP der Produkte (`default-src 'self'; script-src 'self'; style-src 'self'`) und rendert alle Komponenten; der E2E-Test bricht bei CSP-Verletzungen ab.

## Data Models

Keine. Das DS speichert nichts.

## Correctness Properties

### Property 1: Kontrast der semantischen Paare

*For any* Paar aus Vorder- und Hintergrund-Token (z. B. `foreground`/`background`, `muted-foreground`/`muted`, `primary-foreground`/`primary`) in Hell und Dunkel ist der Kontrast mindestens 4,5 : 1; `ring` und `border` gegenüber `background` mindestens 3 : 1.
**Validates: Requirements 2.5, 6.1**

### Property 2: Akzent ändert nur Akzent

*For any* Wert von `--ds-tone` ändern sich an einer Pill ausschließlich Rahmen-, Hintergrund- und Textfarbe; Maße, Abstände und Typografie bleiben gleich.
**Validates: Requirements 1.3, 2.6, 5.5**

### Property 3: Bewegungsstufe wird korrekt aufgelöst

*For any* Kombination aus `data-motion` (nicht gesetzt, `full`, `reduced`, `off`) und `prefers-reduced-motion` liefert `motionLevel()` die Stufe aus Requirement 4.3 bis 4.5.
**Validates: Requirements 4.3, 4.4, 4.5, 4.6**

## Error Handling

Komponenten werfen keine Fehler zur Laufzeit. Fehlende Pflicht-Props (z. B. `label` bei IconButton) werden durch TypeScript erzwungen und im Entwicklungsmodus mit `console.error` gemeldet.

## Testing Strategy

- **Unit (Vitest, Testing Library):** Rendering, Props, Zustände, Tastaturbedienung je Komponente.
- **axe:** jede Komponente in Hell und Dunkel.
- **Kontrast-Test:** liest `tokens.css`, berechnet Kontraste der definierten Paare (Property 1).
- **Motion-Test:** Property 3 mit gemocktem `matchMedia`.
- **E2E (Playwright, Playground):** CSP-Seite ohne Verstöße, Sheet und Dialog auf Mobile-Viewport, 200 % Textgröße.
