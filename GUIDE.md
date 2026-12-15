# chucamo-component-kit guide

Read this before writing UI for Chucamo SAT or Chucamo IELTS. Look up one component with
`npx chucamo-kit component <Name>`; copy the pointer block into an app's AGENTS.md with `npx chucamo-kit init`.

## Layers and imports

The kit is split the way Astryx splits core from its domain packages. Import each layer from its own path;
an IELTS screen never needs a SAT component and the other way round.

| Layer | Import | Stylesheet | Reference |
| --- | --- | --- | --- |
| Core: actions, inputs, layout, display, feedback, overlays, theme, motion | `chucamo-component-kit` | `chucamo-component-kit/styles.css` | `guide/core.md` |
| Exam frame: shell, header, timer, settings, split pane, passage (highlight, locate), audio, palette | `chucamo-component-kit` | (in `styles.css`) | `guide/exam.md` |
| IELTS: answer types with review states, results, study pieces | `chucamo-component-kit/ielts` | `chucamo-component-kit/ielts.css` | `guide/ielts.md` |
| SAT: Bluebook question header, answers with strike-out, grid-in, navigator, score | `chucamo-component-kit/sat` | `chucamo-component-kit/sat.css` | `guide/sat.md` |

Source mirrors this: `src/core/<family>.js`, `src/exam`, `src/ielts`, `src/sat`. A component that both
products need goes in core or the exam frame; a component only one exam needs goes in its layer.

## Rules

1. Build screens from kit components first. Write app CSS only for layout between components.
2. Use semantic tokens (`--ck-accent`, `--ck-ink-3`, `--ck-surface`). Never use primitives (`--ck-blue-600`)
   or raw hex in app code: they will not follow the product or dark mode.
3. Props say what something is (`variant="danger"`, `tone="green"`), not how it looks. If you need a look
   no prop gives you, go down the escalation path below instead of adding a one-off prop.
4. Every control has a visible label or an accessible `label` prop. Colour is never the only signal.
5. Components are controlled: the app owns `value`, the component calls `onChange(nextValue)`.
6. Animations stop under `prefers-reduced-motion`. New motion must do the same.
7. Dense data is rows, not cards: lists, catalogues and review tables use `Table`, `PaperGrid` or
   `TypeAccuracy`. Cards hold one widget or one object.
8. Numbers are type, not tiles: a key figure is large text with a small label, no icon in a tinted circle
   and no decorative badge. Colour goes on data (a band bar, a wrong answer), not on chrome.

## Escalation path

Stop at the first step that works.

1. **Props**: use the component as designed.
2. **Tokens**: override a semantic token on a wrapper (`style={{ '--ck-accent': ... }}`) or in the product
   theme in `src/core/tokens.css`.
3. **Component tokens**: composite components expose their own (`.ck-exam { --ck-exam-head-bg }`).
4. **className**: every component takes `className`; target the stable `ck-*` class names.
5. **New component in the kit**: if two screens need the same thing, it belongs here, with a demo section
   and an entry in this file.

The CSS is not in an `@layer`. The app uses Tailwind 3, whose preflight is unlayered and would beat any
layered kit rule (every button would lose its background). Specificity stays low (one class) instead.

## Tokens

Three layers, in `src/core/tokens.css`. Light values follow Astryx's neutral theme (ground `#f1f4f7`,
ink `#0a1317`, hairline `rgb(5 54 89 / .1)`, accent `#0064e0`, controls 28 / 32 / 36 px as `--ck-size-sm|md|lg`).

| Layer | Examples | Who uses it |
| --- | --- | --- |
| Primitive | `--ck-blue-600`, `--ck-crimson-600` | Only the semantic layer |
| Semantic | `--ck-accent`, `--ck-accent-soft`, `--ck-brand`, `--ck-brand-soft`, `--ck-brand-strong`, `--ck-accent-strong`, `--ck-accent-tint`, `--ck-ring`, `--ck-ink`…`--ck-ink-4`, `--ck-surface`, `--ck-fill`, `--ck-gray-fill`, `--ck-line`, `--ck-green`/`-50`, `--ck-red`/`-50`, `--ck-amber`/`-50`, `--ck-radius*`, `--ck-shadow-1..3`, `--ck-ease`, `--ck-fast/base/slow` | Components and app CSS |
| Component | `--ck-exam-paper`, `--ck-exam-head-bg`, `--ck-exam-reading-font`, `--ck-split` | One composite |

Accent family: `accent` (fills, links), `accent-hover`, `accent-strong` (text on a soft background),
`accent-bright` (gradients, dots), `accent-soft` / `accent-soft-2` (soft backgrounds), `accent-line`
(borders), `accent-tint` / `accent-tint-2` / `accent-wash` (12% / 18% / 6% overlays), `on-accent` (text on a fill).

Brand family: `brand` (logo dot, product mark text), `brand-soft` (product mark background), `brand-strong`.
Use brand only for identity (logo area, the SAT / IELTS mark). Everything interactive uses the accent.

## Products and appearance

| Attribute on `<html>` | Values | Effect |
| --- | --- | --- |
| `data-product` | `sat` (default), `ielts` | Swaps the brand colour: SAT blue, IELTS red. The accent stays blue |
| `data-theme` | `light`, `dark` (deep navy), unset = system | Swaps primitives and neutrals |

`applyProduct('ielts')` sets the attribute; `<ProductSwitch value onChange />` renders the SAT / IELTS
control. The app stores the choice (per user on the server). A subtree can carry its own
`data-product` (the demo does this); semantic tokens recompute inside it.

What differs between products is decided in the app (routes, filters, test layouts). The kit gives each
product its brand colour and the exam layouts; it does not know about tests or users.

## Component bands

| Band | Components | API style |
| --- | --- | --- |
| Utility | `Divider`, `Kbd`, `Spinner`, `Skeleton*`, `Reveal`, `AnimatedNumber` | Few knobs |
| Controls | `Button`, `IconButton`, `Input`, `Textarea`, `Select`, `FilterSelect`, `Checkbox`, `Switch`, `RadioGroup`, `Chip`, `Segmented`, `SearchField`, `DatePicker`, `DateTimePicker`, `DateRangePicker`, `Calendar`, `FileDrop`, `Rating` | Value + onChange + label, small variant sets |
| Display | `Badge`, `Stat`, `Progress`, `Ring`, `Avatar`, `IconTile`, `Alert`, `EmptyState`, `Table`, `CopyBlock`, `PlanCard`, `ProductMark`; IELTS `BandScore`, `ResultSummary`, `BandProfile`, `TypeAccuracy`; SAT `SatScore` | Data in, no state |
| Compositions | `Page`, `PageHeader`, `Toolbar`, `Section`, `SlideOver`, `Dialog`, `Menu`, `SelectionBar`, `Toaster`, exam frame, `PaperGrid` | Slots (`header`, `footer`, `actions`, children), not more props |

## Component reference

One file per layer, one `###` section per component: import, what it is for, props, do / don't, example.
`npx chucamo-kit component <Name>` prints a section.

## Checklist for a new or changed component

- Lives in the right layer (core, exam frame, `ielts`, `sat`) and is exported from that entry only.
- Uses semantic or component tokens only; looks right in SAT and IELTS, light and dark, and in the exam
  contrast modes when it renders inside `ExamShell`.
- Keyboard: reachable, visible `--ck-ring` focus, Escape closes overlays, arrows move inside groups.
- Has a label; state is not colour-only.
- Review-capable answer components take `readOnly`, `correct` and `status` with the same meaning as the others.
- Reduced motion turns its animation off.
- Takes `className`; root has one stable `ck-*` class; variants are `ck-name--variant`, states `is-*`.
- Has a demo section and an entry in its `guide/<layer>.md` file and in the README table.
