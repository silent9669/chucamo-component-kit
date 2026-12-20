# chucamo-component-kit

Live demo: https://silent9669.github.io/chucamo-component-kit/

UI building blocks for [Chucamo](https://chucamo.org) SAT and Chucamo IELTS, in four layers: core components, a shared exam frame, and separate IELTS and SAT exam layers. Every animation turns off when the user prefers reduced motion.

## Install

```bash
npm install https://github.com/silent9669/chucamo-component-kit/releases/download/v1.1.0/chucamo-component-kit-1.1.0.tgz
```

Install the packed tarball attached to the release, not GitHub's "Source code" archive: the release asset never
changes, so the lockfile checksum stays valid (generated archives can be re-created with a different checksum,
which breaks `npm ci` with EINTEGRITY). The URL needs no git in the build image.

```js
import 'chucamo-component-kit/styles.css';   // core + exam frame
import 'chucamo-component-kit/ielts.css';     // only if you use the IELTS layer
import 'chucamo-component-kit/sat.css';       // only if you use the SAT layer
import { Button, Page, PageHeader, ExamShell, PassagePane } from 'chucamo-component-kit';
import { ChoiceList, AnswerReview, BandProfile, PaperGrid } from 'chucamo-component-kit/ielts';
import { SatAnswerList, SatQuestionNavigator } from 'chucamo-component-kit/sat';
```

| Layer | Import | What is in it |
| --- | --- | --- |
| Core | `chucamo-component-kit` | Actions, inputs, layout, display, feedback, overlays, theme and products, motion |
| Exam frame | `chucamo-component-kit` | Shell, header, timer, settings (text size, contrast), split pane, passage with highlight and locate, audio, palette |
| IELTS | `chucamo-component-kit/ielts` | Every official answer type with a review state, explanation and locate, band score, result summary, band profile, accuracy by type, paper grid, criteria |
| SAT | `chucamo-component-kit/sat` | Bluebook question header, answers with strike-out, grid-in with preview, Question X of Y navigator, score |

`dist/` is committed, so installing from GitHub needs no build step. React 18 or 19 is a peer dependency.

## Look

The structure and the light values come from Meta's [Astryx](https://github.com/meta/astryx): semantic tokens over raw values, a cool grey ground (`#f1f4f7`), ink `#0a1317`, blue-grey hairlines, a `#0064e0` accent, 28 / 32 / 36 px control heights, flat surfaces, rows for dense data and numbers as type rather than tiles. Controls keep Apple's feel: filled buttons, gray-fill inputs, an iOS-style segmented control, spring-like easing. Dark mode is a deep navy.

## Guide for people and agents

[GUIDE.md](GUIDE.md) holds the rules, the token layers, the layers and imports and the escalation path; `guide/core.md`, `guide/exam.md`, `guide/ielts.md` and `guide/sat.md` hold a spec for each component (import, purpose, props, do / don't, example). In an app:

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
| `ProductSwitch`, `applyProduct`, `PRODUCTS`, `ProductMark` | SAT / IELTS product: brand colour and the product name |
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

## Exam frame (`chucamo-component-kit`)

| Component | Notes |
| --- | --- |
| `ExamShell`, `ExamHeader`, `PartBanner` | Full-screen test frame; `layout`: sat, ielts; `textSize`; `contrast`: standard, white-on-black, yellow-on-black |
| `ExamSettings` | Header Settings button: text size and colour contrast |
| `ExamTimer`, `useCountdown`, `formatClock` | Countdown from a server `endsAt`; warns, can be hidden |
| `SplitPane`, `PassagePane` | Resizable passage / questions panes; `highlightable` passage (five colours, recolour, clear), `evidence` marks and scrolls to a quote |
| `AudioPlayer` | `mode`: exam (plays once, no pause or seek), review |
| `QuestionPalette`, `QuestionGrid`, `ReviewToggle` | Question navigation by part: answered, flagged and review states |
| `QuestionGroup`, `QuestionItem` | "Questions 1–5" with instructions, numbered items with a review status |

## IELTS layer (`chucamo-component-kit/ielts`)

Answer components share `readOnly`, `correct` and `status` for review.

| Component | Notes |
| --- | --- |
| `ChoiceList`, `JudgementChoice` | Lettered single / multiple choice; TRUE-FALSE-NOT GIVEN and YES-NO-NOT GIVEN |
| `GapText`, `GapInput` | Completion tasks: text with `{{n}}` blanks; review prints the key after a wrong gap |
| `OptionBank`, `MatchingSelect` | Matching headings, information, features, endings |
| `EssayBox`, `countWords` | Writing with a live word count against the minimum |
| `SpeakingRecorder` | Preparation countdown, then microphone recording |
| `Waveform` | Live microphone level while recording |
| `AnswerReview` | Status, your answer against the key, Explanation and Locate |
| `BandScore`, `formatBand`, `ResultSummary` | Bands 0–9 in halves; band, correct answers, time and parts |
| `BandProfile`, `TypeAccuracy` | Skills against the target band; accuracy by question type, weakest first |
| `PaperGrid` | Test catalogue as rows with one cell per skill (start, continue, grading, band, Pro) |
| `CriteriaScores` | The four Writing / Speaking criteria as inputs or figures |

## SAT layer (`chucamo-component-kit/sat`)

| Component | Notes |
| --- | --- |
| `SatQuestionHeader` | Number, Mark for Review, ABC eliminator switch |
| `SatAnswerList` | Answers with strike-out and review states |
| `SatGridIn` | Student-produced response with Answer Preview |
| `SatQuestionNavigator` | "Question 3 of 27" with Current / Unanswered / For Review |
| `SatScore` | Total and section scores |

## Develop

```bash
npm install
npm run demo   # http://localhost:4600
npm run build  # writes dist/, commit it
npm run pages  # writes docs/ for GitHub Pages, commit it
```
