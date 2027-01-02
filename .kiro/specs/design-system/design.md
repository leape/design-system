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
    C[Komponenten: Button, Chip, SegmentedControl, TabBar, Sheet …]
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
  package.json  package-lock.json  .npmrc   # "@leape/design-system", exports, peerDependencies, save-exact
  tsconfig.json  tsconfig.build.json
  eslint.config.js  .prettierrc.json  .prettierignore
  vitest.config.ts  vite.config.ts  playwright.config.ts
  .github/workflows/ci.yml
  src/
    lib/                       # gemeinsame Hilfen: cx.ts, tone.ts, dev.ts, scroll-lock.ts, modal.tsx
    motion.ts                  # motionLevel(), useMotionLevel()
    ui/                        # ein Modul je Komponente
      button.tsx  icon-button.tsx  input.tsx  textarea.tsx  label.tsx  card.tsx  visually-hidden.tsx
      chip.tsx  switch.tsx  radio-group.tsx  segmented-control.tsx  tab-bar.tsx
      dialog.tsx  sheet.tsx  toast.tsx
  styles/
    tokens.css                 # @import tokens/base.css, semantic.css, motion.css
    tokens/
      base.css                 # Grundwerte: Zink- und Rot-Skala, Typo, Abstände, Radien
      semantic.css             # semantische Tokens hell/dunkel, Akzent, Fokus, Höhen, Safe-Area
      motion.css               # Motion-Tokens (MDK) + Bewegungsstufen
    components.css             # @import tokens.css, components/_shared.css, eine Zeile je Komponente
    components/
      _shared.css              # Overlay, Scroll-Sperre, Keyframes
      <komponente>.css         # eine Datei je Komponente
  playground/                  # Vite-App, nicht im Paket
    index.html  csp.html  main.tsx  csp.tsx  registry.ts  toolbar.tsx  playground.css  vite-env.d.ts
    pages/<komponente>.tsx  pages/accent.tsx  pages/fixtures.tsx
  tests/
    setup.ts  tokens/contrast.test.ts  motion.test.ts  ui/<komponente>.test.tsx
    e2e/                       # Playwright gegen den gebauten Playground: csp, a11y, overlays, text-zoom, accent
  docs/components/<komponente>.md
  licenses/ LICENSE  SHADCN-LICENSE  MDK-NOTICE.md
  scripts/ clean.mjs  release.mjs
  dist/                        # gebaut, nur im Release-Commit enthalten
  CHANGELOG.md  README.md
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
  --ds-control-xs: 1.75rem; --ds-control-sm: 2.25rem; --ds-control-md: 2.75rem; --ds-control-lg: 3.25rem;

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
| Chip | Radix Toggle, ohne Auswahl `<button>` | `pressed`, `onPressedChange`, `appearance: 'outline' \| 'soft' \| 'solid'`, `check`, `tone` | ja |
| Switch | Radix Switch | – | – |
| RadioGroup | Radix RadioGroup | – | – |
| SegmentedControl | Radix ToggleGroup (single) | `value`, `onValueChange`, `items` | – |
| TabBar | `nav` + Liste | `items: { id, label, icon?, href? }[]`, `activeId`, `asChild` für Links | – |
| Dialog | Radix Dialog | – | – |
| Sheet | Radix Dialog | `side: 'bottom'` (v0.1 nur unten) | – |
| Toast | Radix Toast | `duration`, `action` | – |
| Card | `div` | – | – |
| VisuallyHidden | Radix VisuallyHidden | – | – |

- **Chip:** Höhe `--ds-control-sm` (Standard), Radius `--ds-radius-full`, Breite nach Inhalt. `outline`: Rahmen `--ds-border-width` (1 px, wie alle Linien) in `--ds-tone`, Hintergrund `--background`. `soft`: Fläche `--ds-tone` mit 12 %, Text `--ds-tone`. Beide bei `pressed` gefüllt mit `--ds-tone`, Text `--ds-tone-foreground`, Häkchen auf Wunsch (`check`). `solid`: immer gefüllt, `pressed` zusätzlich mit Häkchen und stärkerem Gewicht (Requirement 6.3). Die Prop `tone` setzt nur `style={{ '--ds-tone': …, '--ds-tone-foreground': … }}`. Siehe D19.
- **TabBar:** fest am unteren Rand als Option des Produkts (Positionierung über Produkt-Layout), Safe-Area unten, aktiver Eintrag mit `aria-current="page"` und zweitem Merkmal. Darstellung (Icons, nur Text, Indikator) über Variante `appearance: 'text' | 'icon-text'`.
- **SegmentedControl:** Indikator gleitet mit `--ds-ease-spring` zum aktiven Element (nur bei `full`).
- **Sheet:** gleitet von unten mit `--ds-duration-moderate`; bei `reduced` nur Einblenden; Griff oben, Safe-Area unten.

### Icons (Requirement 10)

```
src/icons.ts             # export * from 'lucide-react' (Export "./icons")
src/lib/icon-registry.ts # Namen der DS-Icons → Lucide-Standards
src/ui/icon.tsx          # Icon, IconProvider, useIcon, IconName
styles/components/icon.css
```

- `Icon` rendert `as` oder das über `name` aufgelöste Bauteil mit Klasse `ds-icon` und Größenvariante. Ohne `size` übernimmt das Icon die Größe, die das umgebende Element vorgibt (Button, TabBar, Chip); die Grundregel steht deshalb in `:where(.ds-icon)` (Spezifität 0), Größenvarianten `.ds-icon:where(.ds-icon--md)` überstimmen den Container bewusst.
- Tokens: `--ds-icon-sm` (1rem), `--ds-icon-md` (1.25rem), `--ds-icon-lg` (1.5rem) in `base.css`; Strichstärke `--ds-icon-stroke` (1.75) als Usage-Token in `icon.css`, per CSS-`stroke-width` (überstimmt das Attribut von Lucide).
- `IconProvider icons={{ close: MyClose }}` legt die Überschreibungen in einen React-Kontext; verschachtelte Provider ergänzen die äußeren. `useIcon(name)` liefert das wirksame Bauteil. Chip (Häkchen) und ToastClose (X) nutzen `Icon name=…`.
- Ersatz-Icons müssen `className`, `aria-hidden`, `focusable` und weitere SVG-Props annehmen (wie Lucide).
- Produkte nutzen eigene Icons über `@leape/design-system/icons` (gleiche gepinnte Version) oder ein anderes Set über `Icon as={…}`.

### CSS-Konventionen

- Klassen: `ds-<komponente>`, Varianten `ds-<komponente>--<variante>`, Teile `ds-<komponente>-<teil>`. Zustände über Attribute (`[data-state]`, `[aria-pressed]`, `[aria-current]`).
- Jede Regel hat genau die Spezifität einer Klasse: Basis `.ds-x`, Varianten, Zustände und Teile innerhalb von `:where()` (siehe D6), damit später geladene Produkt-Regeln mit einer Klasse gewinnen (Requirement 1.4).
- Keine Schatten außer `0 1px 2px` für schwebende Elemente; Trennung über `--border`.

### CSP (Requirement 7)

- Die Scroll-Sperre von Radix Dialog (`react-remove-scroll`) fügt ein `<style>`-Element ein. Geprüft in `@radix-ui/react-dialog@1.3.6`: `RemoveScroll` wird nur innerhalb von `Dialog.Overlay` gerendert; dessen `react-style-singleton` ruft `document.createElement('style')` auf und wird von `style-src 'self'` blockiert.
- **Entscheidung (D5):** Das DS rendert `Dialog.Overlay` nie. Dialog und Sheet rendern ein eigenes Overlay `<div class="ds-overlay">` als direktes Kind von `Dialog.Portal` und eine eigene, referenzgezählte Scroll-Sperre, die die Klasse `ds-scroll-locked` auf `html` setzt (`overflow: hidden`, `overscroll-behavior: none`). Eine Lockerung der CSP ist nicht nötig. `scrollbar-gutter: stable` hält dabei den Platz einer klassischen Scrollleiste frei, damit die Seite nicht seitlich springt. Einschränkung: iOS Safari kann die Seite dahinter weiterhin federn lassen; für v0.1 akzeptiert. Stil-Zuweisungen über das CSSOM (`element.style.x = …`, React-Prop `style`) sind unter `style-src 'self'` erlaubt.
- `playground/csp.html` setzt die CSP der Produkte (`default-src 'self'; script-src 'self'; style-src 'self'`) und rendert alle Komponenten; der E2E-Test bricht bei CSP-Verletzungen ab.
- **Geprüft (v0.1):** `tests/e2e/csp.spec.ts` öffnet auf `csp.html` Dialog und Sheet (Klasse `ds-scroll-locked` auf `html` gesetzt und nach dem Schließen wieder entfernt), zeigt einen Toast, bedient Pill, Switch, RadioGroup und SegmentedControl und wechselt Theme und Bewegungsstufe. Ergebnis: keine CSP-Verletzung (`securitypolicyviolation` und Konsole) und kein `<style>`-Element im Dokument. Die Entscheidung D5 ist damit bestätigt; `src/` importiert `Dialog.Overlay` nirgends.

## Data Models

Keine. Das DS speichert nichts.

## Correctness Properties

### Property 1: Kontrast der semantischen Paare

*For any* Paar aus Vorder- und Hintergrund-Token (z. B. `foreground`/`background`, `muted-foreground`/`muted`, `primary-foreground`/`primary`) in Hell und Dunkel ist der Kontrast mindestens 4,5 : 1; `ring` und `input` gegenüber `background` mindestens 3 : 1. `border` ist dekorativ und wird nicht geprüft (siehe D9).
**Validates: Requirements 2.5, 6.1**

### Property 2: Akzent ändert nur Akzent

*For any* Wert von `--ds-tone` ändern sich an einem Chip ausschließlich Rahmen-, Hintergrund- und Textfarbe; Maße, Abstände und Typografie bleiben gleich.
**Validates: Requirements 1.3, 2.6, 5.5**

### Property 3: Bewegungsstufe wird korrekt aufgelöst

*For any* Kombination aus `data-motion` (nicht gesetzt, `full`, `reduced`, `off`) und `prefers-reduced-motion` liefert `motionLevel()` die Stufe aus Requirement 4.3 bis 4.5.
**Validates: Requirements 4.3, 4.4, 4.5, 4.6**

## Error Handling

Komponenten werfen keine Fehler zur Laufzeit. Fehlende Pflicht-Props (z. B. `label` bei IconButton) werden durch TypeScript erzwungen und im Entwicklungsmodus mit `console.error` gemeldet.

## Testing Strategy

- **Unit (Vitest, Testing Library):** Rendering, Props, Zustände, Tastaturbedienung je Komponente.
- **axe:** jede Komponente in Hell und Dunkel, per Playwright im gebauten Playground (siehe D13).
- **Kontrast-Test:** liest `styles/tokens/base.css` und `styles/tokens/semantic.css`, berechnet Kontraste der definierten Paare (Property 1, Paare siehe D9).
- **Motion-Test:** Property 3 mit gemocktem `matchMedia`.
- **E2E (Playwright, Playground):** CSP-Seite ohne Verstöße, Sheet und Dialog auf Mobile-Viewport, 200 % Textgröße.

## Abweichungen und Entscheidungen (Umsetzung v0.1)

Bei Planung und Umsetzung von v0.1 getroffene Entscheidungen. Wo sie vom Text oben abweichen, gelten sie.

D5, D18, D19 und D20 stehen ausführlich und auf Englisch in `docs/decisions/` (0001 bis 0004). Neue Entscheidungen, die für Produkte oder spätere Änderungen wichtig sind, kommen nur noch dorthin.

Farben: Die Farb-Tokens nach shadcn-Konvention und `--ds-tone` in diesem Dokument (u. a. D9, D10, D11) sind überholt. Es gilt `docs/decisions/0007-colours-by-role-and-material.md`.

| # | Entscheidung | Grund |
|---|---|---|
| D1 | **Umfang (Entscheidung der Nutzerin):** Tabs, Select und Collapsible entfallen in v0.1 („kommen bei Bedarf“). v0.1 = Button, IconButton, Input, Textarea, Label, Pill, Switch, RadioGroup, SegmentedControl, TabBar, Dialog, Sheet, Toast, Card, VisuallyHidden (15). | Das DS bleibt schlank. Spätere Ergänzung = neue Dateien + eine `@import`-Zeile, sonst nichts. |
| D2 | **TypeScript 6.0.3** statt der neuesten 7.1.2. | `typescript-eslint@8.76.0` verlangt `typescript >=4.8.4 <6.1.0`. |
| D3 | **`@playwright/test` 1.66.0** statt 1.66.1. | 1.66.0 nutzt `chromium_headless_shell-1259`, das lokal bereits vorhanden ist; kein Browser-Download nötig. |
| D4 | **Radix als Einzelpakete** (`@radix-ui/react-*`) statt Meta-Paket `radix-ui`. | Nur neun Primitives nötig; kleinere, explizite Abhängigkeitsliste. |
| D5 | **Scroll-Sperre / CSP:** `Dialog.Overlay` wird nie gerendert (dort steckt `react-remove-scroll`, das ein `<style>` einfügt). Eigenes Overlay `<div class="ds-overlay">` direkt in `Dialog.Portal` und eigene referenzgezählte Sperre über `ds-scroll-locked` auf `html`. Keine CSP-Lockerung. Einschränkung: Federn der Seite in iOS Safari bleibt möglich. Siehe Abschnitt CSP. | Requirement 7.2, 7.3. |
| D6 | **Spezifität:** jede DS-Regel hat genau eine Klasse Spezifität: Basis `.ds-x`, Varianten, Zustände und Teile in `:where()` angehängt (`.ds-button:where(.ds-button--ghost)`, `.ds-pill:where([aria-pressed="true"])`). Reines `:where(.ds-x)` (Spezifität 0) wird nicht verwendet. | Eine später geladene Produkt-Regel mit einer Klasse gewinnt (Requirement 1.4), Element-Resets im Produkt (`button {…}`) löschen die DS-Stile aber nicht. |
| D7 | **Token-Ebenen in eigenen Dateien:** `styles/tokens/base.css` (Grundwerte) → `styles/tokens/semantic.css` (Bedeutung, hell/dunkel, Akzent, Fokus, Höhen, Safe-Area) → `styles/tokens/motion.css` (MDK-Tokens + Stufen); `styles/tokens.css` importiert nur. Nutzungs-Tokens je Komponente (`--ds-button-height` …) stehen am Anfang der jeweiligen Komponenten-Datei. Komponenten verwenden nur semantische und Motion-Tokens. | Modularität; Requirement 2.4 („semantisch aus Grundwerten abgeleitet“). |
| D8 | **Ein Modul je Komponente:** `src/ui/<name>.tsx` + `styles/components/<name>.css` + `tests/ui/<name>.test.tsx` + `docs/components/<name>.md` + `playground/pages/<name>.tsx`; `styles/components.css` = `@import "./tokens.css";` + `@import "./components/_shared.css";` + eine Zeile je Komponente. Gemeinsame TS-Hilfen nur in `src/lib/` (statt `src/utils.ts`). | Erweiterbar, ohne fremde Module anzufassen. |
| D9 | **Kontrast-Paare (Property 1):** Text ≥ 4,5 : 1 für foreground/background, card-foreground/card, popover-foreground/popover, primary-foreground/primary, secondary-foreground/secondary, muted-foreground/muted, muted-foreground/background, accent-foreground/accent, destructive-foreground/destructive, destructive/background; ≥ 3 : 1 für ring/background und input/background. **`--border` ist dekorativ** (Trennlinien, Kartenränder) und wird nicht geprüft; Grenzen von Bedienelementen nutzen `--input`. | Feine Zink-200-Linien sind gewünscht; Requirement 2.5 verlangt 3 : 1 nur für Bedienelemente und Fokus. |
| D10 | **Abweichungen von den shadcn-Zink-Werten**, wo sie D9 verfehlen (nur durch Wahl einer anderen Grundstufe; der Kontrast-Test entscheidet): hell `--muted-foreground` = gray-600 (zinc-500 auf zinc-100 ergibt 4,38 : 1); `--input` = gray-500 in beiden Themes; hell `--destructive` = red-600 mit Vordergrund gray-50; dunkel `--destructive` = red-500 mit Vordergrund gray-950. Umsetzung: `tests/tokens/contrast.test.ts` besteht mit genau diesen Startwerten; weitere Änderungen waren nicht nötig. | Requirement 2.5, automatisierte Prüfung. |
| D11 | **Akzentwerte sind HSL-Kanäle** (`--ds-tone: 200 80% 40%`) wie alle Farb-Tokens; Komponenten nutzen `hsl(var(--ds-tone))` bzw. `hsl(var(--ds-tone) / .08)`. Die Props `tone` / `toneForeground` nehmen Kanal-Strings und setzen über `style` nur diese zwei Variablen. | Requirement 2.2, Standard `--ds-tone: var(--foreground)`. |
| D12 | **Motion-Ergänzungen:** `--ds-reveal-scale: .96` (1 bei `reduced`), `--ds-motion-space: 1` (0 bei `reduced`/`off`) multipliziert die Dauer räumlicher Übergänge (Indikator im SegmentedControl, Sheet). `motionLevel()` liefert `full`, wenn `data-motion` einen unbekannten Wert hat, wie das CSS (keine Regel greift). Bei `off` sind Dauern `0ms`; falls Radix Presence dann nicht aushängt, `1ms` verwenden und hier festhalten. | Requirement 4.3; JS und CSS stimmen überein. |
| D13 | **axe läuft per Playwright im gebauten Playground** (je Komponentenseite, hell und dunkel) über `@axe-core/playwright`; jsdom kann keine Farbkontraste berechnen. **Property 2** läuft ebenfalls in Playwright (braucht echtes CSS); ein Unit-Test prüft, dass `tone` nur die zwei Variablen setzt. | Requirement 6.5 „im Playground“. |
| D14 | **SegmentedControl-Segmente sind gleich breit**; der Indikator bewegt sich über `transform: translateX(calc(var(--ds-segment-index) * 100%))`, Index und Anzahl über die Prop `style`. | Kein Messen, keine Layout-Effekte, SSR- und CSP-tauglich. |
| D15 | **TabBar positioniert sich nicht** (kein `position: fixed`); sie ergänzt nur den Safe-Area-Abstand unten. Produkte platzieren sie. | Requirement 1.2. |
| D16 | **Release in diesem Lauf:** `scripts/release.mjs` und CHANGELOG werden vorbereitet und mit `--dry-run` geprüft; Tag `v0.1.0` wird **nicht** gesetzt, Tides wird **nicht** angepasst (Tides Task 2.2). Den Tag setzt die Nutzerin später mit `npm run release -- 0.1.0`. | Entscheidung der Nutzerin. |
| D17 | Quell-Importe nutzen `.js`-Endungen (`module`/`moduleResolution: "nodenext"`), damit `dist/` gültiges Node-ESM ist; Vite/Vitest lösen `.js` → `.ts(x)` auf. | Konsumenten ohne bundler-spezifische Auflösung. |
| D18 | **Select nativ statt Radix:** Select ist ein natives `<select>` im Look von Input. Die Liste ist in Browsern mit `appearance: base-select` und Maus oder Trackpad im DS-Stil, sonst die Systemliste. | Radix Select rendert `react-remove-scroll` und ein eigenes `<style>`, beides nicht abschaltbar und mit strikter CSP blockiert (Requirement 7.2, 7.3). Funktioniert dadurch auch ohne React. |
| D19 | **Chip statt Pill, gemeinsame Stile mit Badge:** Badge ist nur zum Lesen, Chip zum Drücken (auslösen oder auswählen). Beide haben `outline`, `soft` und `solid`. Auswählbar ist ein Chip nur mit `pressed`, `defaultPressed` oder `onPressedChange`, sonst ist er ein einfacher Button ohne `aria-pressed`. Frühere Entscheidungen nennen noch den alten Namen Pill und `filled` (heute `solid`). | Das System legt die Funktion fest, das Aussehen ist frei; Regeln für den Einsatz setzt das Produkt. |
| D20 | **Gemeinsame Größenskala, Trefferfläche getrennt von der sichtbaren Höhe:** `xs` 28, `sm` 36, `md` 44, `lg` 52 px gelten für alle Komponenten mit `size`; geteilt wird nur die Höhe, nicht Schrift oder Innenabstand. Jede Komponente bietet nur benötigte Stufen und hat eine eigene Voreinstellung. Auf Touch-Geräten wächst nur die unsichtbare Trefferfläche (`--ds-hit-area`). Einzelheiten und Erweiterung: `docs/sizes.md`. | Button, Chip und Badge passen in einer Zeile zusammen, auch auf dem Handy. Der Preis: Das Produkt achtet bei kleinen Elementen auf Abstand. |

### Weitere Abweichungen in der Umsetzung

- **Abgeleitete Tokens je Theme-Bereich:** `--ds-tone`, `--ds-tone-foreground`, `--ds-focus-outline` und `--ds-shadow-float` verweisen auf Theme-Farben. Sie stehen auf `:root, .light, .dark`, damit ein Teilbaum mit `.light`/`.dark` sie aus seinen eigenen Farben neu berechnet (eine Custom Property mit `var()` wird dort aufgelöst, wo sie deklariert ist). Geometrie-Tokens (Fokusbreite, Höhen, Safe-Area, Linienstärke) stehen nur auf `:root`. Folge: Ein `.light`/`.dark`-Teilbaum innerhalb eines Produkt-Bereichs mit eigenem `--ds-tone` setzt den Akzent auf neutral zurück; die Ton-Klasse gehört an das Theme-Element oder darunter (dokumentiert in README und `pill.md`).
- **Requirement 4.2 und 6.3:** „Wechsel bei Tabs/Segment“ lautet jetzt „Wechsel bei SegmentedControl“, „ausgewählte Pills und Tabs“ lautet „ausgewählte Pills, Segmente und TabBar-Einträge“ (Folge von D1).
- **Property 1:** Text an D9 angepasst (`input` statt `border`).
- **Token `--ds-backdrop`** (neu, `styles/tokens/semantic.css`, nur `:root`): Farbe des Overlays hinter Dialog und Sheet als HSL-Kanäle (`var(--ds-gray-950)`), in beiden Themes dunkel. `.ds-overlay` in `_shared.css` nutzt `hsl(var(--ds-backdrop) / .5)`. Grund: Komponenten verwenden nur semantische Tokens, und kein shadcn-Token passt für einen in beiden Themes dunklen Hintergrund.
- **Playground-Hilfsdateien:** neben den geplanten Dateien `playground/layout.tsx` (`PageSection`, `Demo`, gemeinsam für `main.tsx` und `csp.tsx`) und `playground/icons.tsx` (Playground-Kurznamen für Lucide-Icons aus `src/icons.ts`). `registry.ts` braucht je Seite eine Import-Zeile plus einen Eintrag. `csp.html` rendert auch die versteckte Seite `fixtures`, damit die CSP-Prüfung die `tone`-Styles abdeckt.
- **Hover nur bei `@media (hover: hover)`:** Hover-Regeln von Button, Pill, SegmentedControl, TabBar, Switch, RadioGroup, Input und Textarea stehen in dieser Media Query, damit Touch-Geräte keinen hängenden Hover-Zustand zeigen. Deaktivierte Elemente sind überall ausgenommen.
- **Gedrückt (Requirement 5.3):** `:active` steht außerhalb der Hover-Query, damit Touch-Geräte beim Drücken Rückmeldung bekommen. Button und Pill skalieren leicht, der Switch-Knopf verkleinert sich (Skalierung jeweils mal `--ds-motion-space`, bei `reduced`/`off` also keine); Pill und Switch tönen zusätzlich die Fläche, Radio bekommt Rahmen `--foreground` und Fläche `--accent`, Segment und TabBar-Eintrag die Farbe `--foreground`. Input und Textarea haben keinen eigenen Gedrückt-Zustand (das Drücken fokussiert sie; Fokus ist gestaltet); Hover verstärkt dort den Rahmen auf `--muted-foreground`, außer bei Fokus und `aria-invalid`.
- **Card:** `CardTitle` ist standardmäßig `h3` und bietet ebenfalls `asChild` (für eine andere Überschriftenebene).
- **RadioGroupItem:** `children` werden zum sichtbaren Label (Wrapper `ds-radio-group-option`, `<label htmlFor>` mit erzeugter `id`); `className` und `ref` gehen an den Radio-Button selbst.
- **SegmentedControl:** Bei `dir="rtl"` an der Wurzel (Radix ToggleGroup schreibt `dir` immer, gesteuert über Radix `DirectionProvider`) setzt der Indikator `--ds-segment-direction: -1`, damit er sich in Leserichtung bewegt. Tastatur wie Radix ToggleGroup: Pfeiltasten bewegen den Fokus, Enter/Leertaste wählen (keine Auswahl beim Fokussieren). `--ds-segment-count` und `--ds-segment-index` stehen per `style` auf der Wurzel; der Indikator erbt sie.
- **TabBar:** Teile `TabBarList` (`ul`) und `TabBarItem` (`li` mit `button.ds-tab-bar-action`, bei `asChild` das Link-Element); `className` und `ref` von `TabBarItem` gehen an Button bzw. Link. Der aktive Indikator blendet über `opacity` ein (keine Skalierung, daher auch bei `reduced` passend). Bei `appearance="text"` werden Icons im `items`-Modus nicht gerendert und in den Teilen per CSS ausgeblendet.
- **Switch und RadioGroup:** sichtbare Größe 24 px bzw. 20 px; ein unsichtbares `::before` vergrößert die Trefferfläche auf `--ds-hit-area` (44 px auf Touch-Geräten).
- **`::placeholder`-Regeln** haben die Spezifität Klasse + Pseudo-Element (0,1,1), weil Pseudo-Elemente nicht in `:where()` stehen dürfen; Produkte überschreiben sie mit `.x::placeholder`.
- **D12 bestätigt:** Unter `data-motion="off"` (Dauern `0ms`) hängt Radix Presence Dialog, Sheet und Overlay korrekt aus (`tests/e2e/overlays.spec.ts`); der `1ms`-Ausweg ist nicht nötig.
- **Eine Animation je Zustand:** Radix Presence hängt beim ersten `animationend` aus. Dialog, Sheet und Toast haben daher je Zustand genau eine Keyframe-Animation, die Deckkraft und Bewegung kombiniert. Beim Sheet steckt `--ds-motion-space` in den Keyframes (`opacity: var(--ds-motion-space)`, `translateY(calc(100% * var(--ds-motion-space)))`) statt in der Dauer: bei `full` gleitet es ohne Ausblenden, bei `reduced` blendet es nur ein (statt „Dauer × `--ds-motion-space` plus Deckkraft“ aus dem Plan, was bei `reduced` das Ausblenden abgeschnitten hätte).
- **Tokens `--ds-layer-modal` (50) und `--ds-layer-toast` (60)** (neu, `styles/tokens/semantic.css`, nur `:root`): Stapelreihenfolge für Overlay, Dialog, Sheet und Toast-Viewport, damit Produkte sie an eigene Ebenen anpassen können.
- **Overlay auf Touch-Geräten:** `.ds-overlay` bekommt bei `pointer: coarse` `cursor: pointer`, weil iOS Safari sonst auf einem nicht klickbaren `div` kein `click` auslöst, auf das Radix zum Schließen wartet (Radix' eigenes Overlay registriert dafür einen leeren Click-Listener). Rein CSS, keine Ref-Verkettung.
- **`ModalRoot`** ist immer modal (kein `modal`-Prop) und verwaltet `open` selbst (kontrolliert/unkontrolliert), damit `ModalOverlay` den Zustand für `data-state` aus einem Kontext lesen kann; Radix' eigener Kontext ist nicht öffentlich.
- **Sheet:** Prop `side` nur `'bottom'` (Klasse `ds-sheet--bottom`, weitere Kanten später ohne API-Bruch); der Griff `ds-sheet-handle` wird immer gerendert (abschaltbar per Produkt-CSS). Maximale Breite `--ds-sheet-max-width: 40rem`, zentriert, damit das Sheet auf breiten Bildschirmen nicht über die ganze Breite läuft.
- **Dialog/Sheet-Teile:** `DialogTrigger`/`DialogClose` (und Sheet-Pendants) sind die Radix-Buttons mit Klassen `ds-dialog-trigger`/`ds-dialog-close` ohne eigenes Aussehen; gedacht für `asChild` mit `Button`. Ein fest eingebautes X im Dialog gibt es nicht.
- **Toast:** `ToastAction` ist ein DS-`Button` (`outline`, `sm`) und `ToastClose` ein DS-`IconButton` (`ghost`, mit eingebautem Kreuz-Icon, ersetzbar über `children`), beide per Radix `asChild`. Bei schmalem Viewport relativ zur Textgröße (Container Query `max-width: 20rem` auf `.ds-toast-viewport`, `rem` folgt der Wurzel-Schriftgröße) rückt die Aktion unter den Text; ohne das überlagerte sie bei 200 % Text den Text.
- **TabBar:** `overflow-wrap: anywhere` an `.ds-tab-bar-action`, damit lange Beschriftungen bei 200 % Text umbrechen statt in den Nachbareintrag zu laufen.
- **`overlays.spec.ts`** prüft zusätzlich die CSS-Seite von Property 3 mit `emulateMedia({ reducedMotion: 'reduce' })`: ohne `data-motion` sind `--ds-motion-space` und `--ds-reveal-distance` `0`, mit `data-motion="full"` `1` bzw. `0.75rem`.
- **`text-zoom.spec.ts`** prüft zusätzlich zum Plan (abgeschnittener Inhalt bei `overflow: hidden/clip`) auch, dass kein `ds-*`-Element mit eigenem Text breiter als seine Box wird, und zeigt dabei zwei Toasts an. `a11y.spec.ts` liest die Seitenliste aus `playground/registry.ts` (nicht versteckte Einträge), damit eine neue Registry-Zeile automatisch geprüft wird; Theme und Bewegungsstufe werden in den E2E-Tests über die Toolbar gesetzt.
- **`playwright-core` 1.66.0** als exakte devDependency: `@axe-core/playwright` hat `playwright-core` als Peer und npm installierte sonst 1.66.1 daneben, deren Typen nicht zu `@playwright/test` 1.66.0 passen (Typecheck-Fehler). Mit dem Pin wird eine Version geteilt (D3).
- **Release-Skript (`scripts/release.mjs`):** bricht zusätzlich zum Plan ab, wenn `HEAD` losgelöst ist (es braucht einen Branch, auf den es zurückwechselt) oder eine unbekannte Option übergeben wird. Schlägt Commit oder Tag fehl, wechselt es trotzdem auf den Branch zurück. `--dry-run` führt alle Prüfungen inklusive `npm run check` aus und gibt die Git-Befehle nur aus. Geprüft (v0.1): `npm run release -- 0.1.0 --dry-run` endet mit 0, legt keinen Tag und keinen Commit an.
- **CHANGELOG:** ohne Vergleichs-/Tag-Link unter der Versionsüberschrift, weil der Tag `v0.1.0` in diesem Lauf nicht existiert (D16) und der Link bis dahin ins Leere zeigen würde.
- **`package.json`** behält `"private": true`: Installation erfolgt über den Git-Tag, nicht über die npm-Registry; `private` verhindert ein versehentliches `npm publish`.
