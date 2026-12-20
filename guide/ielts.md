# IELTS layer

Import from `chucamo-component-kit/ielts`; add `chucamo-component-kit/ielts.css` once. Answer types follow the
official task families. Every answer component has the same review props:

| Prop | Meaning |
| --- | --- |
| `readOnly` | The candidate cannot change the answer (review). |
| `correct` | The key: a value (`'B'`, `'TRUE'`, `'ii'`), an array for "choose TWO", or the accepted text for a gap. |
| `status` | `correct` · `wrong` · `skipped`, for components that cannot work it out (gaps, matching). |

## Answer types and value shapes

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


### ChoiceList
`options: [{ value, label }]`, `value`, `onChange`, `multiple`, `max`, `lettered`, `label`, `readOnly`, `correct`.
Review marks the key green and a wrong pick red; other options dim.
Example: `<ChoiceList multiple max={2} value={a[4] || []} onChange={v => set(4, v)} options={opts} />`

### JudgementChoice
`kind`: `tfng` · `ynng`, `value`, `onChange`, `readOnly`, `correct`. Values are the official upper-case words.

### GapInput, GapText
`GapInput`: `number`, `value`, `onChange`, `readOnly`, `status`, `correct` (printed after a wrong or empty gap).
`GapText`: `text` with `{{n}}`, `values`, `onChange(n, text)`, `readOnly`, `review: { [n]: { status, correct } }`.
Each gap input gets `id="ielts-q-<n>"` so the palette can scroll to it.

### OptionBank, MatchingSelect
`OptionBank`: `title`, `options: [{ value, label }]`. `MatchingSelect`: `number`, `prompt`, `options` (add
`short: true` to show only the key), `value`, `onChange`, `readOnly`, `status`, `correct`.

### EssayBox, countWords
`value`, `onChange`, `minWords` (150 / 250), `readOnly`, `label`. The word count turns amber under the minimum.
No spell check or autocorrect, as in the test. Tab indents; Esc then Tab moves focus on.

### SpeakingRecorder
`prepSeconds`, `maxSeconds`, `allowRetry`, `onComplete(blob, seconds)`. Asks for the microphone on Start.

### Waveform
`stream` (a `MediaStream`), `bars`, `label`. Moving bars from the microphone level while recording.

### AnswerReview
Under a question in review. `status`, `given`, `correct`, `explanation` (text or nodes), `onLocate`, `defaultOpen`.
Shows the state, your answer against the key, a Locate button (call `setEvidence(quote)` for the
`PassagePane` or transcript) and an Explanation toggle. Do: write the explanation as the reason
("Paragraph C: … 'modest pace' rules out A"), not the answer again.

### BandScore, formatBand
`band` (0–9 in halves), `label`, `size`: `sm` · `md` · `lg` (overall band on a result page).

### ResultSummary
`band`, `raw`, `total`, `timeSpent` (seconds), `parts: [{ label, correct, total }]`, children (actions).
Top of a Listening or Reading review.

### BandProfile
`skills: [{ key, label, band }]`, `target`, `overall`. One bar per skill on the 0–9 scale with the target
line; skills at or above the target turn green. The overall band shows only when `overall` is set. The dashboard's main element.

### TypeAccuracy
`rows: [{ key, label, correct, total }]`, `onSelect(row)`, `actionLabel`, `empty`. Accuracy by question type,
weakest first; red under 50%, amber under 75%. Use it to send the learner to practice of that type.

### PaperGrid
`skills: [{ key, label }]`, `rows: [{ id, title, meta, cells: { [skill]: { state, band, to } } }]`,
`renderLink(cell, props)` (router link) or `onOpen(row, skill)`. `state`: `start` · `continue` · `waiting`
(graded by a mentor) · `reviewed` (checked by the candidate, no band) · `done` (shows the band) · `locked` (Pro) · `none`. The catalogue: one row per test,
one cell per skill. Example: `renderLink={(cell, props) => <Link to={cell.to} {...props} />}`.
`row.to` with `renderLink` makes the row title a link (for example, to a full-test page).

### CriteriaScores
`criteria: [[key, label]]`, `value`, `onChange`, `readOnly`. The four Writing or Speaking criteria, 0–9.
