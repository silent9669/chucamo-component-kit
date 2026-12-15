# Core components

Import from `chucamo-component-kit`. Families: action (`Button`, `IconButton`, `Chip`, `Menu`, `BackLink`,
`CopyBlock`), input (`Segmented`, `Field`, `Input`, `Textarea`, `Select`, `Checkbox`, `Switch`, `RadioGroup`,
`SearchField`, `FilterSelect`, `FileDrop`, `Rating`, `Calendar`, `DatePicker`, `DateTimePicker`,
`DateRangePicker`), layout (`Page`, `PageHeader`, `Toolbar`, `Section`, `Card`, `Divider`, `SelectionBar`,
`Accordion`), display (`Badge`, `Stat`, `Progress`, `Ring`, `IconTile`, `Avatar`, `Kbd`, `Table`, `Steps`,
`Pagination`, `Breadcrumbs`, `NavTabs`, `PlanCard`), feedback (`EmptyState`, `Skeleton*`, `Alert`, `Spinner`, `PageLoader`,
`LoadingDots`, `IndeterminateBar`, `toast`, `Toaster`), overlay (`Dialog`, `SlideOver`, `Tooltip`), theme
(`useTheme`, `ThemeSwitch`, `applyProduct`, `ProductSwitch`, `ProductMark`), motion (`burst`,
`AnimatedNumber`, `Reveal`).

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


### ProductMark
`product` (optional; defaults to `<html data-product>`). "SAT" or "IELTS" in the brand colour, next to the logo.
Do: show it once, in the app shell. Don't: use it as a status badge.

### Table
`columns: [{ key, label, align, render(row) }]`, `rows`, `rowKey`, `empty`, `caption`. Rules and alignment, no zebra
stripes; right-align numbers with `align: 'right'`. Wrap in `<Card pad={false}>`.

### NavTabs
`items: [{ key, label, to, count }]`, `current` (key), `renderLink(item, props)` for the router link, `label`.
Links between the sub-pages of one area (the admin pages). Do: keep it to one row; it scrolls sideways on
narrow screens. Don't: use it for in-page views; use `Segmented` for those.

### FileDrop
`accept`, `onFile(file)`, `label`, `hint`, `preview` + `onClear` (images), `disabled`. `multiple` with `onFiles(files)` takes a batch
in one drop or browse. Do: say what goes in it in `label`. Don't: upload in the component; the app owns uploads and progress.
