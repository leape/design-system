# Requirements Document

## Introduction

`@leape/design-system` ist ein kleines, wiederverwendbares Design System für eigene Web-Apps. Es stellt **Grundlagen** (Tokens) und **Komponenten** als Bausteine bereit. Es enthält keine Produktentscheidungen: keine Produkt- oder Markenfarben, kein Seitenlayout und keine Festlegung, welche Komponente ein Produkt wo einsetzt.

Ansatz: Komponenten abgeleitet von [shadcn/ui](https://ui.shadcn.com/) auf Basis von [Radix](https://www.radix-ui.com/) Primitives, ohne Tailwind, mit normalem CSS, semantischen `ds-*`-Klassen und CSS-Custom-Properties. Vorbild für Ansatz und Paketstruktur ist das Design System von Tobias Oberpaul (MIT); übernommen wird der Ansatz, kein Fork.

Erster Konsument ist [Tides](https://github.com/leape/tides). Anforderungen von Tides fließen nur als allgemeine Fähigkeiten ein (z. B. „Pille mit Akzentfarbe“), nie als Tides-spezifische Werte.

### Leitprinzipien

1. **Bausteine, keine Produkte:** Das DS liefert Komponenten und Tokens. Welche Komponente wo und in welcher Farbe erscheint, entscheidet das Produkt.
2. **Clean und reduziert:** neutrale Palette, feine Linien statt Schatten, ruhige Typografie, dezente Mikroanimationen.
3. **Barrierefrei als Standard:** Tastatur, Screenreader, sichtbarer Fokus, ausreichende Kontraste, Touch-Ziele.
4. **Überschreibbar:** Produkte passen über Tokens und eigene, später geladene Regeln an, ohne das DS zu ändern.
5. **Stabil und gepinnt:** Produkte binden eine feste Version; nichts ändert sich ungefragt.

## Glossary

- **DS**: Dieses Design System (`@leape/design-system`)
- **Produkt**: Eine App, die das DS einbindet (z. B. Tides)
- **Grundlagen**: Tokens für Farbe, Typografie, Abstände, Radien, Fokus, Bewegung
- **Semantischer Token**: Token mit Bedeutung statt Wert, z. B. `--background`, `--muted-foreground`
- **Akzent-Schnittstelle**: Dokumentierte CSS-Variable bzw. Prop, über die ein Produkt einer Komponente eine Farbe gibt (z. B. `--ds-tone`)
- **Bewegungsstufe**: `full`, `reduced` oder `off`, gesetzt über `data-motion` am Wurzelelement
- **Theme**: Hell oder Dunkel; gesetzt über System, `data-theme` oder Klasse `.light`/`.dark`
- **Playground**: Seite im Repo zum Ansehen und Prüfen aller Komponenten und Zustände

## Requirements

### Requirement 1: Abgrenzung zum Produkt

**User Story:** Als Produkt-Entwickler*in möchte ich Layout, Navigation und Produktfarben im Produkt festlegen und später ändern können, ohne das DS anzupassen.

#### Acceptance Criteria

1. THE DS SHALL keine Produkt-, Marken-, Modul- oder Statusfarben über die semantischen Tokens hinaus enthalten
2. THE DS SHALL keine Seitenlayouts, Screen-Strukturen oder Navigationsentscheidungen vorgeben; Komponenten wie Tab-Leiste oder Segment-Leiste sind Angebote, deren Einsatz das Produkt bestimmt
3. THE DS SHALL für Komponenten, die eine Produktfarbe tragen können (z. B. Chip, Badge, Progress), eine dokumentierte Akzent-Schnittstelle bereitstellen
4. THE DS SHALL alle Komponenten-Styles mit niedriger Spezifität (`:where()` bzw. eine Klasse) schreiben, sodass Produkt-Regeln, die nach dem DS geladen werden, ohne `!important` gewinnen
5. THE DS SHALL produktspezifische Logik, Inhalte, Daten und spezielle Animationen (z. B. eine Produkt-Visualisierung) nicht enthalten

### Requirement 2: Farb-Tokens

**User Story:** Als Produkt-Entwickler*in möchte ich eine neutrale, semantische Farbbasis für Hell und Dunkel, die ich bei Bedarf überschreiben kann.

#### Acceptance Criteria

> Überholt: Für die Farben (1, 2, 4 und 6) gilt `docs/decisions/0007-colours-by-role-and-material.md`.

1. THE DS SHALL semantische Farb-Tokens nach der shadcn-Konvention bereitstellen: `background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`, `primary`, `primary-foreground`, `secondary`, `secondary-foreground`, `muted`, `muted-foreground`, `accent`, `accent-foreground`, `destructive`, `destructive-foreground`, `border`, `input`, `ring`
2. THE DS SHALL Farb-Tokens als HSL-Kanäle (`H S% L%`) ablegen, damit Komponenten und Produkte Transparenz über `hsl(var(--x) / α)` nutzen können
3. THE DS SHALL je einen Satz Werte für Hell und Dunkel liefern; Dunkel greift bei `prefers-color-scheme: dark`, außer `data-theme`/Klasse erzwingt ein Theme
4. THE DS SHALL eine neutrale, kühle Graustufen-Skala (Zink-Grau wie shadcn) als Grundwerte bereitstellen, aus der die semantischen Tokens abgeleitet sind
5. THE DS SHALL für alle Text-/Hintergrund-Paare der semantischen Tokens mindestens WCAG-AA-Kontrast (4,5 : 1 für Text, 3 : 1 für Bedienelemente und Fokus) einhalten und dies automatisiert prüfen
6. THE DS SHALL Produktfarben ausschließlich über die Akzent-Schnittstelle (Requirement 1.3) aufnehmen und für Text auf Akzentflächen eine Vordergrundfarbe als zweite Variable (`--ds-tone-foreground`) vorsehen

### Requirement 3: Weitere Grundlagen

**User Story:** Als Produkt-Entwickler*in möchte ich einheitliche Typografie, Abstände, Radien und Fokus-Stile.

#### Acceptance Criteria

1. THE DS SHALL die Systemschrift (`ui-sans-serif, system-ui, sans-serif`) verwenden und keine Webfonts laden
2. THE DS SHALL eine Typo-Skala (z. B. `--ds-text-xs` bis `--ds-text-3xl`), Schriftgewichte und Zeilenhöhen als Tokens bereitstellen; Überschriften mit leicht negativer Laufweite
3. THE DS SHALL eine Abstands-Skala auf 4-px-Basis und Radien (`--radius` plus abgeleitete Stufen und `--ds-radius-full` für Pillen) bereitstellen
4. THE DS SHALL einen einheitlichen, gut sichtbaren Fokus-Ring über `:focus-visible` für alle interaktiven Komponenten definieren
5. THE DS SHALL Höhen für Bedienelemente als gemeinsame, erweiterbare Skala von Tokens führen; gleicher Größenname heißt in jeder Komponente gleiche Höhe. Die Trefferfläche von Bedienelementen beträgt auf Touch-Geräten mindestens 44 CSS-Pixel, auch wenn das Element sichtbar kleiner ist. Produkte dürfen sie verkleinern, aber nicht unter WCAG 2.2, Kriterium 2.5.8. Links im Fließtext sind ausgenommen
6. THE DS SHALL Safe-Area-Abstände (`env(safe-area-inset-*)`) für Komponenten am Bildschirmrand (Tab-Leiste, Sheet) berücksichtigen

### Requirement 4: Bewegung

**User Story:** Als Produkt-Entwickler*in möchte ich eine gemeinsame, dezente Bewegungssprache und eine Bewegungsstufe, die ich im Produkt steuern kann.

#### Acceptance Criteria

1. THE DS SHALL Motion-Tokens für Dauer (`fast`, `moderate`, `slow`), Kurven (`standard`, `spring`) und Distanzen für Einblenden bereitstellen
2. THE DS SHALL Mikroanimationen der Komponenten (Hover, Drücken, Öffnen/Schließen von Dialog, Sheet, Toast, Wechsel bei SegmentedControl) ausschließlich über diese Tokens umsetzen
3. THE DS SHALL drei Bewegungsstufen über `data-motion="full|reduced|off"` am Wurzelelement unterstützen: `full` alle Animationen; `reduced` kurze Ein- und Ausblendungen ohne Bewegung im Raum, ohne Federn und Skalierung; `off` keine Animationen
4. WHILE kein `data-motion` gesetzt ist, THE DS SHALL `prefers-reduced-motion: reduce` als `reduced` und sonst `full` behandeln
5. THE DS SHALL das Setzen von `data-motion` dem Produkt überlassen; ob ein Produkt `full` trotz Systemeinstellung erlaubt, ist eine Produktentscheidung
6. THE DS SHALL eine kleine Hilfsfunktion `motionLevel()` bereitstellen, die die wirksame Stufe liefert, damit Produkte eigene Animationen daran ausrichten können
7. THE DS SHALL die Motion-Tokens aus dem MDK von Tobias Oberpaul mit Attribution übernehmen, ohne MDK als Abhängigkeit einzubinden

### Requirement 5: Komponenten v0.1

**User Story:** Als Produkt-Entwickler*in möchte ich die für ein mobiles Tagebuch nötigen Bausteine in konsistenter Qualität.

#### Acceptance Criteria

1. THE DS SHALL in v0.1 folgende Komponenten bereitstellen: Button, IconButton, Input, Textarea, Label, Chip (umschaltbar, mit Akzent; bis 0.3.0 „Pill“), Switch, RadioGroup, SegmentedControl, TabBar (untere Navigation), Dialog, Sheet (von unten), Toast, Card, VisuallyHidden
2. THE DS SHALL interaktive Komponenten auf Radix-Primitives aufbauen, wo Radix eine passende Primitive hat (Dialog, Switch, RadioGroup, Toggle, ToggleGroup, Toast, VisuallyHidden, Label, Slot)
3. THE DS SHALL für jede Komponente die Zustände Standard, Hover, Fokus, Gedrückt, Ausgewählt (falls zutreffend) und Deaktiviert gestalten
4. THE DS SHALL Varianten sparsam halten (z. B. Button: `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`; Größen `sm`, `md`, `lg`, `icon`)
5. THE DS SHALL bei Chip und Badge dieselben Stile `outline` (Rahmen in Akzentfarbe), `soft` (Fläche zart getönt) und `solid` (Fläche in Akzentfarbe) anbieten. Badge ist nur zum Lesen; Chip löst etwas aus oder ist auswählbar, dann mit dem Zustand `pressed` über `aria-pressed`
6. THE DS SHALL jeder Komponente `className` und das Weiterreichen von Props und Refs erlauben und für zusammengesetzte Komponenten `asChild` (Radix Slot) anbieten, wo es sinnvoll ist
7. THE DS SHALL TabBar und SegmentedControl als Navigations-Bausteine ohne Router-Abhängigkeit anbieten (aktiver Eintrag als Prop, Links per `asChild`)

### Requirement 6: Barrierefreiheit

**User Story:** Als Nutzer*in mit Einschränkungen möchte ich, dass alle Bausteine bedienbar sind.

#### Acceptance Criteria

1. THE DS SHALL WCAG 2.2 AA als Zielniveau für alle Komponenten anstreben
2. THE DS SHALL alle Komponenten per Tastatur bedienbar machen und Rollen, Zustände und Bezeichnungen korrekt auszeichnen
3. THE DS SHALL Informationen nie nur über Farbe vermitteln; ausgewählte Chips, Segmente und TabBar-Einträge haben neben der Farbe ein zweites Merkmal (Füllung, Gewicht oder Markierung)
4. THE DS SHALL Textvergrößerung bis 200 % ohne abgeschnittene Inhalte unterstützen (Größen in `rem`, keine festen Höhen für Text)
5. THE DS SHALL jede Komponente mit einem automatisierten axe-Test im Playground prüfen

### Requirement 7: Kompatibilität mit strikter Content Security Policy

**User Story:** Als Produkt-Entwickler*in möchte ich das DS in einer App mit strikter CSP (`script-src 'self'; style-src 'self'`) nutzen.

#### Acceptance Criteria

1. THE DS SHALL keine Ressourcen von Drittanbietern laden (keine Fonts, Icons oder Skripte von CDNs)
2. THE DS SHALL keine `<style>`-Elemente zur Laufzeit einfügen und kein `eval` verwenden
3. THE DS SHALL prüfen, ob Radix-Abhängigkeiten (insbesondere die Scroll-Sperre von Dialog und Sheet) zur Laufzeit Styles einfügen, und dann entweder eine CSP-taugliche Alternative bereitstellen oder die nötige Lockerung dokumentieren
4. THE DS SHALL im Playground eine Seite mit der strikten CSP enthalten, auf der alle Komponenten ohne CSP-Verstoß funktionieren

### Requirement 8: Paket, Versionierung und Auslieferung

**User Story:** Als Produkt-Entwickler*in möchte ich das DS als feste Version installieren und gezielt aktualisieren.

#### Acceptance Criteria

1. THE DS SHALL die Exporte `@leape/design-system/ui/<komponente>`, `/styles/tokens.css`, `/styles/components.css`, `/motion` bereitstellen
2. THE DS SHALL ohne Build-Schritt beim Konsumenten installierbar sein (gebautes `dist/` im Tag oder `prepare`-Skript; siehe Design)
3. THE DS SHALL Releases als Git-Tags nach SemVer (`vMAJOR.MINOR.PATCH`) mit Changelog-Eintrag veröffentlichen; Breaking Changes nur mit neuer Major-Version (vor 1.0: Minor)
4. THE DS SHALL React als `peerDependency` führen und eigene Abhängigkeiten mit exakten Versionen pinnen
5. THE DS SHALL TypeScript-Typen für alle Komponenten ausliefern
6. THE DS SHALL MIT-lizenziert sein und die Lizenz von shadcn/ui sowie die Herkunft übernommener Motion-Tokens unter `licenses/` nennen

### Requirement 9: Playground und Qualität

**User Story:** Als Entwickler*in möchte ich alle Komponenten an einem Ort sehen, prüfen und Änderungen sicher veröffentlichen.

#### Acceptance Criteria

1. THE DS SHALL einen Playground (statische Vite-Seite) enthalten, der jede Komponente mit allen Varianten und Zuständen in Hell und Dunkel und in allen Bewegungsstufen zeigt
2. THE DS SHALL im Playground eine Akzent-Demo enthalten, die zeigt, wie ein Produkt Farben über die Akzent-Schnittstelle setzt
3. THE CI SHALL Typprüfung, Lint, Tests (inkl. axe und Kontrastprüfung) und Build bei jedem Push ausführen
4. THE DS SHALL jede Komponente mit einer kurzen Dokumentation (Zweck, Props, Akzent-Schnittstelle, Barrierefreiheit) versehen

### Requirement 10: Icons

**User Story:** Als Produkt-Entwickler*in möchte ich ein einheitliches Standard-Icon-Set, das ich bei Bedarf ganz oder teilweise durch eigene Icons ersetzen kann.

#### Acceptance Criteria

1. THE DS SHALL [Lucide](https://lucide.dev/) (`lucide-react`, exakt gepinnt) als Standard-Icon-Set verwenden und unter `@leape/design-system/icons` für Produkte weiterreichen
2. THE DS SHALL einen Baustein `Icon` bereitstellen, der jedes Icon-Bauteil (`as`) oder ein benanntes DS-Icon (`name`) mit einheitlicher Größe (`sm`, `md`, `lg`, Standard: Größe des umgebenden Elements) und Strichstärke aus Tokens darstellt
3. THE DS SHALL Icons ohne `label` für Screenreader ausblenden (`aria-hidden`) und Icons mit `label` als Grafik mit Bezeichnung auszeichnen
4. THE DS SHALL die Icons, die seine Komponenten selbst verwenden, als benannte Icons führen (`check`, `minus`, `close`, `error`, `chevronDown`, `chevronLeft`, `chevronRight`, `arrowRight`, `arrowUpRight`) und intern nur über diese Namen beziehen
5. THE DS SHALL einen `IconProvider` bereitstellen, über den ein Produkt einzelne oder alle benannten Icons ersetzen kann; ohne Provider gelten die Lucide-Standards
6. THE DS SHALL Größen und Strichstärke als Tokens führen, die Produkte überschreiben können
7. THE DS SHALL die ISC-Lizenz von Lucide unter `licenses/` beilegen

## Nicht in v0.1

- Datums- und Kalender-Komponente (kommt, wenn ein Produkt sie braucht)
- Datenvisualisierung und Diagramme
- Layout-Komponenten für Seiten und Raster
- Veröffentlichung in einer npm-Registry (vorerst Git-Tags)
- Tabs, Select, Collapsible (kommen bei Bedarf)

## Entschieden

- **Neutralton:** kühles Zink-Grau. Produkte können die semantischen Tokens überschreiben.

## Offene Punkte

1. **Kurve `spring`:** `linear()`-Federkurve wie im MDK; Fallback für Browser ohne `linear()` prüfen.
