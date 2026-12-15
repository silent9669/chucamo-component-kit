# SAT layer

Import from `chucamo-component-kit/sat`; add `chucamo-component-kit/sat.css` once. Bluebook-style pieces for the
digital SAT. Pair them with the exam frame (`ExamShell layout="sat"`, `ExamHeader`, `ExamTimer`, `PassagePane`).

### SatQuestionHeader
`number`, `flagged`, `onFlag(next)`, `eliminating`, `onEliminating(next)` (shows the ABC switch). The strip
above each question.

### SatAnswerList
`options: [{ value, label }]`, `value`, `onChange`, `eliminating`, `eliminated` (values crossed out),
`onEliminate(nextList)`, `readOnly`, `correct`. With `eliminating` on, each option gets a cross-out button;
choosing a crossed-out option restores it. Review marks the key and a wrong pick.

### SatGridIn
`value`, `onChange`, `readOnly`, `status`, `correct`. Student-produced response: up to 5 characters (6 with a
minus), digits, one `.` or one `/`, with the Answer Preview (fractions drawn stacked).

### SatQuestionNavigator
`items: [{ id, label, answered, flagged }]`, `currentId`, `onSelect(id)`, `onReview()`, `title`
("Section 1, Module 2: Math"). The bottom-bar "Question 3 of 27" button and its popover with the
Current / Unanswered / For Review legend.

### SatScore
`total` (400–1600), `readingWriting`, `math` (200–800 each). The total uses the brand colour.
