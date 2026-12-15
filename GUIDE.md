# chucamo-component-kit guide

Read this before writing UI for Chucamo SAT or Chucamo IELTS. Look up one component with
`npx chucamo-kit component <Name>`; copy the pointer block into an app's AGENTS.md with `npx chucamo-kit init`.

## Rules

1. Build screens from kit components first. Write app CSS only for layout between components.
2. Use semantic tokens (`--ck-accent`, `--ck-ink-3`, `--ck-surface`). Never use primitives (`--ck-blue-600`)
   or raw hex in app code: they will not follow the product or dark mode.
3. Props say what something is (`variant="danger"`, `tone="green"`), not how it looks. If you need a look
   no prop gives you, go down the escalation path below instead of adding a one-off prop.
4. Every control has a visible label or an accessible `label` prop. Colour is never the only signal.
5. Components are controlled: the app owns `value`, the component calls `onChange(nextValue)`.
6. Animations stop under `prefers-reduced-motion`. New motion must do the same.

## Escalation path

Stop at the first step that works.

1. **Props**: use the component as designed.
2. **Tokens**: override a semantic token on a wrapper (`style={{ '--ck-accent': ... }}`) or in the product
   theme in `src/tokens.css`.
3. **Component tokens**: composite components expose their own (`.ck-exam { --ck-exam-head-bg }`).
4. **className**: every component takes `className`; target the stable `ck-*` class names.
5. **New component in the kit**: if two screens need the same thing, it belongs here, with a demo section
   and an entry in this file.

The CSS is not in an `@layer`. The app uses Tailwind 3, whose preflight is unlayered and would beat any
layered kit rule (every button would lose its background). Specificity stays low (one class) instead.

## Tokens

Three layers, in `src/tokens.css`:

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
| Display | `Badge`, `Stat`, `Progress`, `Ring`, `Avatar`, `IconTile`, `Alert`, `EmptyState`, `Table`, `CopyBlock`, `PlanCard`, `BandScore` | Data in, no state |
| Compositions | `Page`, `PageHeader`, `Toolbar`, `Section`, `SlideOver`, `Dialog`, `Menu`, `SelectionBar`, `Toaster`, exam layer | Slots (`header`, `footer`, `actions`, children), not more props |

## Components

### Button
`variant`: `primary` (one per view) · `secondary` · `tinted` · `ghost` · `danger`. `size`: `sm` · default (40px) · `lg`.
`icon`, `count`, `loading` (disables and shows a spinner), `as` (router `Link`). Icon-only → `IconButton` with `label`.

### Card
Surface with a hairline edge. `interactive` lifts on hover; use it only when the whole card is one link or button. `pad={false}` for tables.

### Segmented
2–5 views of the same data. `options: [{ value, label, icon? }]`, `value`, `onChange`, `label`. `renderLink` turns items into links. `size="md"` matches 40px fields (automatic in `Toolbar`). Not for actions.

### Field, Input, Textarea, Select
`<Field label htmlFor hint>` wraps one control. `size="sm"` gives 36px. Filters in a toolbar use `FilterSelect` (icon + label inside).

### Badge
`tone`: none (neutral) · `accent` (`blue` is an alias) · `green` · `red` · `amber`. One or two words.

### Stat
`label`, `value`, `hint`, `icon`. `accent` for the single hero number on a page.

### Page, PageHeader, Toolbar, Section
Every page: `Page` (`width`: default 1200 · `wide` · `narrow` · `full`) → `PageHeader` (`back`, `title`, one `meta` line, `actions`) → `Toolbar` (`search`, `filters`, `actions`) → content in `Section`s (`title`, `description`, `actions`).

### Dialog
`size="sm"` confirms (`tone="danger"` for destructive); `md` / `lg` hold create and edit forms. `title`, `description`, `footer`, focus trap, Escape closes, bottom sheet on phones.

### SlideOver
Side panel for detail or editing next to a list. Bottom sheet on phones.

### SelectionBar
Floats while rows are selected: `count`, `noun`, `onClear`, actions as children.

### ProductSwitch
`value` (`sat` | `ielts`), `onChange`. Pair with `applyProduct`.

## Exam layer

Full-screen test-taking pieces, `src/exam.js` + `src/exam.css`. They render state; the app owns the clock,
answers, autosave and submission.

### ExamShell
`layout`: `sat` · `ielts`. Slots: `header`, `footer`, children (body). Fixed to the viewport. IELTS: dark
header bar, palette in the footer.

### ExamHeader
`title`, `subtitle`, `timer` (centre), children (tools on the right: `ReviewToggle`, help, settings).

### ExamTimer, useCountdown, formatClock
`const left = useCountdown(endsAtMs, onExpire)` → `<ExamTimer seconds={left} warnAt={300} />`. Turns red
under `warnAt`; the candidate can hide it. Store `endsAt` on the server so reloads keep the time.

### PartBanner
`title` ("Part 2") and children ("Read the text and answer questions 14–26.").

### SplitPane
`start`, `end`, `defaultRatio`, `min`. Drag or arrow keys; stacks under 900px. Reading: passage | questions.

### PassagePane
`title`, `subtitle`, `html` (already sanitised) or children. Serif reading type (`--ck-exam-reading-font`).

### AudioPlayer
`src`, `mode`: `exam` (plays once, no pause or seek, volume only) · `review` (seek). `startAt` resumes after
a reload, `onProgress(seconds)` lets the app save the position, `onEnded`.

### QuestionPalette
IELTS bottom bar. `parts: [{ label, items: [{ id, label, answered, flagged }] }]`, `currentId`, `onSelect(id)`.
The current part expands to numbers; the others show "answered of total".

### QuestionGrid
Same items as a grid: SAT review popover, IELTS "review your answers" screen.

### ReviewToggle
`flagged`, `onChange(next)`. Marks a question for review (dot on its palette button).

### QuestionGroup, QuestionItem
`QuestionGroup`: `range` ("Questions 1–5"), `instructions` (keep the official wording, bold the word limit).
`QuestionItem`: `number`, `prompt`, `active`, `id` (scroll target for the palette), the input as children.

### Answer inputs and value shapes

| IELTS task family | Component | Value |
| --- | --- | --- |
| Multiple choice, one answer | `ChoiceList` | `'B'` |
| Multiple choice, choose TWO/THREE | `ChoiceList multiple max={2}` | `['A', 'D']` (one mark per correct letter) |
| True / False / Not given | `JudgementChoice kind="tfng"` | `'TRUE' \| 'FALSE' \| 'NOT GIVEN'` |
| Yes / No / Not given | `JudgementChoice kind="ynng"` | `'YES' \| 'NO' \| 'NOT GIVEN'` |
| Sentence, summary, note, table, form, flow-chart completion; short answer | `GapText` (text with `{{n}}`) or `GapInput` | `'glacier'` per number |
| Matching headings / information / features / sentence endings | `OptionBank` + `MatchingSelect` | option key: `'iv'`, `'C'` |
| Diagram / map labelling | `MatchingSelect` or `GapInput` over the image | key or text |
| Writing Task 1 / 2 | `EssayBox minWords={150 \| 250}` | text; `countWords(text)` |
| Speaking Parts 1–3 | `SpeakingRecorder prepSeconds maxSeconds` | `onComplete(blob, seconds)` |

Completion answers are marked case-insensitively, trimming spaces; the word limit ("NO MORE THAN TWO
WORDS AND/OR A NUMBER") is shown in `instructions` and enforced when marking, not while typing.

### BandScore, formatBand
`band` (0–9 in halves), `label`, `size`: `sm` · `md` · `lg` (overall band on a result page).

## Checklist for a new or changed component

- Uses semantic or component tokens only; looks right in SAT and IELTS, light and dark.
- Keyboard: reachable, visible `--ck-ring` focus, Escape closes overlays, arrows move inside groups.
- Has a label; state is not colour-only.
- Reduced motion turns its animation off.
- Takes `className`; root has one stable `ck-*` class; variants are `ck-name--variant`, states `is-*`.
- Has a demo section and an entry in this file and in the README table.
