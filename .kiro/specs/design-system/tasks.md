# Implementation Plan

Ziel: Release `v0.1.0`, das Tides einbinden kann. Mit `*` markierte Unteraufgaben sind optionale Tests.

- [x] 1. Repo und Paket aufsetzen
  - `package.json` (`@leape/design-system`, Exporte, React als Peer, exakte Versionen, `save-exact=true`), TypeScript strict, ESLint, Prettier, Vitest mit jsdom
  - `licenses/LICENSE`, `licenses/SHADCN-LICENSE`, `licenses/MDK-NOTICE.md`; README um Abgrenzung (Bausteine, keine Produkte) und Nutzung ergänzen
  - CI: typecheck, lint, test, build bei jedem Push
  - _Requirements: 1.5, 8.1, 8.4, 8.5, 8.6, 9.3_

- [x] 2. Tokens
  - [x] 2.1 `styles/tokens.css`: Graustufen-Skala, semantische Tokens hell/dunkel (System, `data-theme`, Klassen), Akzent-Schnittstelle, Typografie, Abstände, Radien, Höhen, Fokus
    - _Requirements: 1.1, 2.1, 2.2, 2.3, 2.4, 2.6, 3.1, 3.2, 3.3, 3.4, 3.5_
  - [x] 2.2 Motion-Tokens (aus MDK mit Attribution), Bewegungsstufen über `data-motion`, Fallback für `linear()`; `src/motion.ts` mit `motionLevel()` und `useMotionLevel()`
    - _Requirements: 4.1, 4.3, 4.4, 4.5, 4.6, 4.7_
  - [x]* 2.3 Kontrast-Test (Property 1) und Motion-Test (Property 3)
    - _Requirements: 2.5, 4.3, 4.4, 4.5_

- [x] 3. Playground und CSP-Prüfung
  - Vite-Playground mit Seiten je Komponente, Umschalter für Theme und Bewegungsstufe, Akzent-Demo
  - `csp.html` mit strikter CSP; Radix Dialog unter CSP prüfen und Entscheidung zur Scroll-Sperre im Design festhalten
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 9.1, 9.2_

- [x] 4. Grundkomponenten
  - Button, IconButton, Input, Textarea, Label, Card, VisuallyHidden; Konventionen `ds-*`, `:where()`, `className`, Refs, `asChild`
  - _Requirements: 1.4, 5.1, 5.3, 5.4, 5.6, 6.2_

- [x] 5. Auswahl-Komponenten
  - Pill (`outline`/`filled`, `tone`, `aria-pressed`, zweites Merkmal bei Auswahl), Switch, RadioGroup
  - _Requirements: 1.3, 2.6, 5.1, 5.2, 5.5, 6.3_
  - [x]* 5.1 Property 2 (Akzent ändert nur Akzent)
    - _Requirements: 1.3, 5.5_

- [x] 6. Navigations-Komponenten
  - SegmentedControl (gleitender Indikator), TabBar (`items`, `activeId`, `aria-current`, Safe-Area, `appearance`), ohne Router-Abhängigkeit
  - _Requirements: 1.2, 3.6, 5.1, 5.7, 6.3_

- [x] 7. Overlays und Rückmeldung
  - Dialog, Sheet (von unten, Griff, Safe-Area), Toast; Animationen über Motion-Tokens in allen Bewegungsstufen
  - _Requirements: 3.6, 4.2, 4.3, 5.1, 5.2, 7.3_

- [x] 8. Barrierefreiheit und Dokumentation
  - axe je Komponente in Hell und Dunkel, Tastatur-Durchgang, 200 % Textgröße; Kurz-Doku je Komponente (Zweck, Props, Akzent, Barrierefreiheit)
  - _Requirements: 6.1, 6.2, 6.4, 6.5, 9.4_

- [x] 9. Release v0.1.0
  - Release-Skript (Build, `dist/` im Release-Commit, Tag), `CHANGELOG.md`, Tag `v0.1.0`; in Tides pinnen (Tides Task 2.2)
  - Hinweis: Tag `v0.1.0` und Pinning in Tides (Tides Task 2.2) bewusst nicht in diesem Lauf; Release-Skript per `--dry-run` geprüft (siehe design.md)
  - _Requirements: 8.2, 8.3_

- [x] 10. Icons
  - `lucide-react` exakt pinnen, `licenses/LUCIDE-LICENSE`, Export `./icons`; `Icon`, `IconProvider`, `useIcon`, benannte DS-Icons; Größen- und Strich-Tokens; Pill und ToastClose auf benannte Icons umstellen; Doku, Playground-Seite, Tests
  - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7_
