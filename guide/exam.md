# Exam frame

Import from `chucamo-component-kit`. Full-screen test-taking pieces shared by SAT and IELTS (`src/exam`).
They render state; the app owns the clock, answers, autosave and submission.

### ExamShell
`layout`: `sat` · `ielts`. `textSize`: `sm` · `md` · `lg`. `contrast`: `standard` · `white-on-black` ·
`yellow-on-black` (repaints every token inside the frame). Slots: `header`, `footer`, children (body). Fixed to the viewport.
Do: keep the test screen light (the app forces light theme on test routes); offer contrast through `ExamSettings`.

### ExamHeader
`title`, `subtitle`, `timer` (centre), children (tools on the right: `ReviewToggle`, `ExamSettings`, Submit).

### ExamSettings
`textSize` (`xs`–`xl`, a slider), `onTextSize`, `contrast` (`standard`, `cream`, `white-on-black`, `yellow-on-black`, swatches), `onContrast`,
`compact` (menu icon only). The header's Settings button, as on the computer-delivered IELTS. Store the two values per user (localStorage) and pass them to `ExamShell`.

### ExamTimer, useCountdown, formatClock
`const left = useCountdown(endsAtMs, onExpire)` → `<ExamTimer seconds={left} warnAt={300} />`. `display="minutes"` shows
"12 minutes left" like the computer-delivered IELTS (seconds in the last minute). Turns red
under `warnAt`; the candidate can hide it. Store `endsAt` on the server so reloads keep the time.
Untimed practice: pass `endsAt = null` and leave the timer out.

### ExamNav
`onPrev`, `onNext`, `prevDisabled`, `nextDisabled`, `onSubmit` (optional tick button), `labels`. The bottom-right controls of
the computer test. Put it in the footer next to `QuestionPalette`.

### PartBanner
`title` ("Part 2") and children ("Read the text and answer questions 14–26.").

### SplitPane
`start`, `end`, `defaultRatio`, `min`. Drag or arrow keys; stacks under 900px. Reading: passage | questions.

### PassagePane
`title`, `subtitle`, `html` (already sanitised) or children.
- `highlightable`: selecting text shows a bar of colours (`colors`, default `HIGHLIGHT_COLORS`: yellow, green, blue,
  pink, orange) and Clear; clicking a highlight recolours or clears all of it. `onHighlightChange(html)` returns the
  text with `<mark class="ck-hl ck-hl--colour">`; keep it per part and pass it back as `html`.
- `evidence`: a quote from the text. The pane marks it (`mark.ck-evidence`) and scrolls to it; matching
  ignores case, spacing and curly quotes. If the quote is not in the text, the pane says so.
Do: pass a stable `html` string (from state). Don't: rebuild the string on every render with different content.
Example: `<PassagePane html={highlights[part] ?? passage} highlightable onHighlightChange={html => save(part, html)} evidence={locate} />`

### AudioPlayer
`src`, `mode`: `exam` (plays once, no pause or seek, volume only) · `review` (seek). `startAt` resumes after
a reload, `onProgress(seconds)` lets the app save the position, `onEnded`.

### QuestionPalette
Bottom bar. `parts: [{ label, items: [{ id, label, answered, flagged, status }] }]`, `currentId`, `onSelect(id)`.
The current part expands to numbers; the others show "answered of total" (in review: correct of total).
`flagged` items carry a small flag; `status` (`correct` · `wrong` · `skipped`) colours items in review.

### QuestionGrid
Same items as a grid: SAT navigator popover, IELTS "review your answers" screen.

### ReviewToggle
`flagged`, `onChange(next)`. Marks the current question for review.

### QuestionGroup, QuestionItem
`QuestionGroup`: `range` ("Questions 1–5"), `instructions` (keep the official wording, bold the word limit).
`QuestionItem`: `number`, `prompt`, `active`, `status` (review), `id` (scroll target for the palette), the input
and, in review, an `AnswerReview` as children.
