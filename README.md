# chucamo-component-kit

Live demo: https://silent9669.github.io/chucamo-component-kit/

UI building blocks for [Chucamo](https://chucamo.org) SAT and Chucamo IELTS: design tokens, buttons, cards, segmented controls, stats, progress, empty states, a slide-over panel, and CSS motion (enter, stagger, press, shimmer, confetti). Every animation turns off when the user prefers reduced motion.

## Install

```bash
npm install https://github.com/silent9669/chucamo-component-kit/archive/refs/tags/v1.0.0.tar.gz
```

The tarball URL needs no git in the build image (Alpine Docker images have none).

```js
import 'chucamo-component-kit/styles.css';
import { Button, Card, Segmented, Stat, PageHeader, SlideOver, burst } from 'chucamo-component-kit';
```

`dist/` is committed, so installing from GitHub needs no build step. React 18 or 19 is a peer dependency.

## Look

The kit follows Apple's Human Interface Guidelines: flat filled buttons, gray-fill secondary buttons and inputs, an iOS-style segmented control, hairline card edges instead of borders, a translucent slide-over panel, and spring-like easing.

## Guide for people and agents

[GUIDE.md](GUIDE.md) holds the rules, the token layers, the escalation path and a spec for each component. In an app:

```bash
npx chucamo-kit init                  # adds a pointer to the guide in ./AGENTS.md
npx chucamo-kit component ChoiceList  # prints one component's spec
```

## Products

`<html data-product="sat">` (default) has a blue brand colour, `data-product="ielts"` a red one (`--ck-brand`, for the logo and the product mark). Buttons, selection and links use `--ck-accent`, which stays blue in both. Use these tokens in app CSS, never `--ck-blue-*`.

```js
applyProduct('ielts');
<ProductSwitch value={product} onChange={setProduct} />
```

## Appearance

Light and dark (deep navy) tokens ship together. Dark applies with `<html data-theme="dark">`, or follows the system when `data-theme` is not set.

```js
const { preference, setPreference } = useTheme(); // 'light' | 'dark' | 'system', saved in localStorage
<ThemeSwitch value={preference} onChange={setPreference} />
```

## Fonts

`--ck-font` uses the system font, so Apple devices show SF Pro, and falls back to Inter / Be Vietnam Pro / Segoe UI. All of them cover Vietnamese. SF Pro itself is not bundled, because Apple's license does not allow serving it on the web. Test-taking screens in the app keep their own Bluebook-style fonts.

## Components

| Component | Notes |
| --- | --- |
| `Button` | `variant`: primary, secondary, tinted, ghost, danger · `size`: sm, lg · `icon`, `count`, `loading`, `as` (e.g. a router `Link`) |
| `IconButton` | Icon-only button with an accessible `label` |
| `Card` | `interactive` lifts on hover |
| `Segmented` | Sliding-thumb control; radios by default, links via `renderLink`; `size="md"` (and inside `Toolbar`) matches 40px fields |
| `Field`, `Input`, `Textarea`, `Select` | Form controls |
| `Badge` | `tone`: accent (alias blue), green, red, amber |
| `Stat` | Number tile; `accent` for the hero tile in the product colour |
| `Progress`, `Ring` | Bar and ring progress |
| `EmptyState`, `Skeleton` | Empty and loading states |
| `Page`, `PageHeader`, `Toolbar`, `Section` | The one page layout: width-capped page, header (back, title, meta, actions), toolbar (search, filters, actions), titled sections |
| `SlideOver` | Side panel on desktop, bottom sheet on phones |
| `ThemeSwitch`, `useTheme`, `applyTheme` | Light / Dark / System appearance |
| `ProductSwitch`, `applyProduct`, `PRODUCTS` | SAT / IELTS product theme |
| `IconTile` | Square behind a card icon, tinted by meaning |
| `Checkbox`, `Switch`, `RadioGroup`, `Chip` | Form controls on native inputs |
| `Menu`, `Tooltip` | Dropdown actions, hover labels |
| `Dialog` | `size`: sm (confirm), md / lg (create and edit windows, close button, bottom sheet on phones) · `description`, `footer`, focus trap |
| `SelectionBar` | Floating "N selected" bar with actions and Clear for bulk actions |
| `PlanCard` | Pricing plan card with price, ticks and one action; `featured` + `badge` |
| `FilterSelect` | Select with its label inside (e.g. Scope), 40px like SearchField and toolbar Segmented |
| `DateRangePicker` | From–to dates in one calendar popover; value `{ from, to }` |
| `SearchField` | Search input with clear button; `suggestions` + `onSelect` make it a keyboard typeahead |
| `Calendar`, `DatePicker`, `DateTimePicker` | Month grid and popover picker on YYYY-MM-DD strings (`min`, `max`, `marks`); DateTimePicker adds a time on YYYY-MM-DDTHH:mm |
| `FileDrop`, `CopyBlock` | Drag-and-drop file input with image preview; read-only text with a copy button |
| `Alert`, `Spinner` | Inline feedback |
| `BackLink`, `Breadcrumbs`, `Pagination` | Navigation for sub pages and long lists |
| `Avatar`, `Kbd`, `Divider`, `Table` | Display |
| `PageLoader`, `LoadingDots`, `IndeterminateBar`, `SkeletonText`, `SkeletonCard` | Loading states |
| `toast()` + `Toaster` | Bottom confirmations |
| `Accordion`, `Steps`, `Rating` | Disclosure, multi-step flows, star ratings |
| `AnimatedNumber`, `Reveal` | Count-up numbers, fade-in on scroll |
| `burst()` | Confetti from a point |

Utility classes: `ck-enter` (fade up), `ck-stagger` (children fade up in turn).

## Exam layer

| Component | Notes |
| --- | --- |
| `ExamShell`, `ExamHeader`, `PartBanner` | Full-screen test frame; `layout`: sat, ielts (dark header, palette in the footer) |
| `ExamTimer`, `useCountdown`, `formatClock` | Countdown from a server `endsAt`; warns, can be hidden |
| `SplitPane`, `PassagePane` | Resizable passage / questions panes; serif reading text |
| `AudioPlayer` | `mode`: exam (plays once, no pause or seek), review |
| `QuestionPalette`, `QuestionGrid`, `ReviewToggle` | Question navigation by part, answered and flagged states |
| `QuestionGroup`, `QuestionItem` | "Questions 1–5" with instructions, numbered items |
| `ChoiceList`, `JudgementChoice` | Lettered single / multiple choice; TRUE-FALSE-NOT GIVEN and YES-NO-NOT GIVEN |
| `GapText`, `GapInput` | Completion tasks: text with `{{n}}` blanks |
| `OptionBank`, `MatchingSelect` | Matching headings, information, features, endings |
| `EssayBox`, `countWords` | Writing with a live word count against the minimum |
| `SpeakingRecorder` | Preparation countdown, then microphone recording |
| `BandScore`, `formatBand` | IELTS bands 0–9 in halves |

## Develop

```bash
npm install
npm run demo   # http://localhost:4600
npm run build  # writes dist/, commit it
npm run pages  # writes docs/ for GitHub Pages, commit it
```
