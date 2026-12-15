import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BookOpen, CalendarDays, Check, ChartColumn, CircleAlert, CircleCheck, Clock3, Copy, Ellipsis, FileSpreadsheet, Flame, GripHorizontal, Info, Layers, LayoutDashboard,
  Library, Minus, NotebookPen, Pencil, Play, Plus, RotateCcw, Search, Shapes, Shuffle, Target, Timer, Trash2, TriangleAlert, Trophy, Upload, X
} from 'lucide-react';
import {
  Alert, Avatar, BackLink, Badge, Breadcrumbs, Button, Card, Checkbox, Chip, Dialog, Divider, EmptyState, Field, IconButton, IconTile, Input, Kbd, Menu,
  PageHeader, Pagination, Progress, RadioGroup, Ring, Segmented, Select, Skeleton, SlideOver, Spinner, Stat, Switch, Table, Textarea, ThemeSwitch, Tooltip, burst, useTheme,
  Accordion, AnimatedNumber, IndeterminateBar, LoadingDots, PageLoader, Rating, Reveal, SkeletonCard, SkeletonText, Steps, Toaster, toast,
  Calendar, CopyBlock, DatePicker, DateTimePicker, FileDrop, SearchField, Page, Toolbar, Section as KitSection, DateRangePicker, FilterSelect, SelectionBar, PlanCard,
  ProductSwitch, ProductMark, applyProduct, ExamShell, ExamHeader, ExamTimer, ExamSettings, ExamNav, PartBanner, SplitPane, PassagePane, AudioPlayer, QuestionPalette, QuestionGrid, ReviewToggle,
  QuestionGroup, QuestionItem
} from '../src/index.js';
import {
  ChoiceList, JudgementChoice, GapText, OptionBank, MatchingSelect, EssayBox, SpeakingRecorder, BandScore, AnswerReview, ResultSummary, BandProfile, TypeAccuracy, PaperGrid, CriteriaScores
} from '../src/ielts/index.js';
import { SatQuestionHeader, SatAnswerList, SatGridIn, SatQuestionNavigator, SatScore } from '../src/sat/index.js';

const WORDS = ['abate', 'aberration', 'acquiesce', 'alleviate', 'ambivalent', 'ameliorate', 'anomaly', 'arbitrary', 'benevolent', 'candid', 'cogent', 'concede'];

const NAV = [
  ['Foundations', [['colors', 'Color'], ['type', 'Typography'], ['shape', 'Radius & depth'], ['motion', 'Motion'], ['icons', 'Icons']]],
  ['Components', [['buttons', 'Buttons'], ['segmented', 'Segmented control'], ['forms', 'Form fields'], ['controls', 'Checkbox, switch, radio'], ['chips', 'Chips'], ['menus', 'Menus & tooltips'], ['dialogs', 'Dialogs & windows'], ['layout', 'Page layout'], ['search', 'Search'], ['dates', 'Calendar & date picker'], ['files', 'File drop & copy'], ['alerts', 'Alerts & spinner'], ['navigation', 'Back, breadcrumbs, pages'], ['display', 'Avatar, kbd, divider'], ['table', 'Table'], ['loading', 'Loading'], ['toasts', 'Toasts'], ['accordion', 'Accordion & steps'], ['rating', 'Rating'], ['counters', 'Counters & reveal'], ['badges', 'Badges'], ['cards', 'Cards'], ['stats', 'Stats & progress'], ['empty', 'Empty & loading'], ['header', 'Page header'], ['panels', 'Panels & windows'], ['theme', 'Appearance']]],
  ['Exam frame', [['exam-shell', 'Test frame'], ['exam-audio', 'Audio & palette']]],
  ['IELTS layer · /ielts', [['exam-answers', 'Answer types'], ['ielts-review', 'Review & locate'], ['exam-writing', 'Writing & speaking'], ['ielts-study', 'Results & study']]],
  ['SAT layer · /sat', [['sat', 'Bluebook pieces']]],
  ['Patterns from chucamo.org', [['shell', 'App shell'], ['streak', 'Streak'], ['decks', 'Set table'], ['heatmap', 'Activity heatmap'], ['notebooks', 'Notebook cards'], ['study', 'Study card'], ['sheet', 'Sheet']]]
];

const Section = ({ id, title, lead, children }) => <section id={id} className="docs-section">
  <h2>{title}</h2>{lead && <p className="docs-lead">{lead}</p>}{children}
</section>;
const Demo = ({ children, code, row = true }) => <div className="docs-demo">
  <div className={row ? 'docs-demo__stage docs-demo__stage--row' : 'docs-demo__stage'}>{children}</div>
  {code && <pre className="docs-code"><code>{code}</code></pre>}
</div>;

const TOKENS = [
  ['Accent', [['--ck-accent', 'Accent'], ['--ck-accent-bright', 'Bright'], ['--ck-accent-strong', 'Strong'], ['--ck-accent-soft', 'Soft']]],
  ['Brand (follows the product)', [['--ck-brand', 'Brand'], ['--ck-brand-strong', 'Strong'], ['--ck-brand-soft', 'Soft']]],
  ['Ink', [['--ck-ink', 'Ink'], ['--ck-ink-2', 'Ink 2'], ['--ck-ink-3', 'Ink 3'], ['--ck-ink-4', 'Ink 4']]],
  ['Surfaces', [['--ck-bg', 'Background'], ['--ck-surface', 'Surface'], ['--ck-fill', 'Fill'], ['--ck-gray-fill', 'Gray fill'], ['--ck-line', 'Line']]],
  ['Status', [['--ck-green', 'Green'], ['--ck-amber', 'Amber'], ['--ck-red', 'Red']]]
];

function Heatmap() {
  const days = Array.from({ length: 371 }, (_, i) => { const n = Math.sin(i * 1.7) * Math.cos(i / 9); return i > 326 ? 1 + (i % 4) : n > .55 ? 1 + Math.round(n * 2) : 0; });
  const weeks = Array.from({ length: 53 }, (_, w) => days.slice(w * 7, w * 7 + 7));
  return <div className="docs-heat" role="img" aria-label="Reviews over the last year">
    {weeks.map((week, w) => <div key={w}>{week.map((level, d) => <i key={d} data-level={level} />)}</div>)}
  </div>;
}

function FloatingWindow({ onClose }) {
  const [min, setMin] = useState(false);
  return <section className="docs-float" role="dialog" aria-modal="false" aria-label="Add to error log">
    <header><GripHorizontal aria-hidden="true" className="docs-float__grip" /><div><b>Add to error log</b><small>Reading and Writing · Question 2</small></div>
      <IconButton label={min ? 'Expand' : 'Minimize'} icon={<Minus />} onClick={() => setMin(!min)} /><IconButton label="Close" icon={<X />} onClick={onClose} /></header>
    {!min && <div className="docs-float__body">
      <div className="docs-answers"><div><small>Your answer</small><b>A</b></div><div><small>Correct</small><b>B. Confirm</b></div></div>
      <div className="docs-chips">{['Careless', 'Concept gap', 'Misread', 'Time pressure', 'Vocabulary'].map((tag, i) => <button key={tag} type="button" aria-pressed={i === 4}>{tag}</button>)}</div>
      <Button onClick={onClose}>Save</Button>
    </div>}
  </section>;
}

function SelectionDemo() {
  const rows = ['Lan Nguyen', 'Minh Tran', 'Vy Do'];
  const [picked, setPicked] = useState(['Lan Nguyen']);
  return <div>
    {rows.map(name => <div key={name} style={{ padding: '8px 0' }}><Checkbox checked={picked.includes(name)} onChange={on => setPicked(on ? [...picked, name] : picked.filter(x => x !== name))} label={name} /></div>)}
    <SelectionBar count={picked.length} onClear={() => setPicked([])}><Button size="sm" variant="secondary">Change role</Button><Button size="sm" variant="secondary">Deactivate</Button></SelectionBar>
  </div>;
}

function App() {
  const theme = useTheme();
  const [tab, setTab] = useState('mine');
  const [size, setSize] = useState('20');
  const [panel, setPanel] = useState(false);
  const [floating, setFloating] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [active, setActive] = useState('colors');
  const [checks, setChecks] = useState({ math: true, rw: false });
  const [notify, setNotify] = useState(true);
  const [mode, setMode] = useState('review');
  const [chips, setChips] = useState(['Careless']);
  const [dialog, setDialog] = useState(false);
  const [editor, setEditor] = useState(false);
  const [q, setQ] = useState('');
  const [picked, setPicked] = useState('');
  const [day, setDay] = useState('2026-12-14');
  const [due, setDue] = useState('');
  const [deadline, setDeadline] = useState('2026-12-20T23:59');
  const [range, setRange] = useState({ from: '', to: '' });
  const [scope, setScope] = useState('all');
  const [image, setImage] = useState('');
  const [page, setPage] = useState(3);
  const [step, setStep] = useState(1);
  const [stars, setStars] = useState(4);
  const [count, setCount] = useState(1340);
  const [product, setProduct] = useState('sat');
  const [examQ, setExamQ] = useState(3);
  const [textSize, setTextSize] = useState('md');
  const [contrast, setContrast] = useState('standard');
  const [locate, setLocate] = useState('');
  const [passage, setPassage] = useState('<p><b>A</b> For most of the last century, alpine glaciers retreated at a modest pace. Since the 1980s, that pace has more than doubled, and the meltwater now feeds rivers that millions of people depend on.</p><p><b>B</b> Measuring a glacier is harder than it sounds. Surveyors once relied on stakes driven into the ice; today, satellites compare surface heights year by year.</p>');
  const [criteria, setCriteria] = useState({ task: 6, cc: 6 });
  const [satFlag, setSatFlag] = useState(false);
  const [satElim, setSatElim] = useState(true);
  const [satStruck, setSatStruck] = useState(['D']);
  const [satAnswer, setSatAnswer] = useState('B');
  const [gridIn, setGridIn] = useState('3/4');
  const [answers, setAnswers] = useState({ 1: 'B', 2: 'TRUE', 7: 'glacier' });
  const [essay, setEssay] = useState('The chart compares the number of visitors to three museums between 2010 and 2020.');
  const setAnswer = (n, v) => setAnswers(a => ({ ...a, [n]: v }));
  useEffect(() => { applyProduct(product); }, [product]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-20% 0px -70% 0px' });
    document.querySelectorAll('.docs-section').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return <div className="docs">
    <aside className="docs-nav" aria-label="Contents">
      <div className="docs-brand"><img src="assets/chucamo.png" width="30" height="30" alt="" /><b>Chucamo kit</b><ProductMark /><small>v1.0.0</small></div>
      <ThemeSwitch compact value={theme.preference} onChange={theme.setPreference} />
      <ProductSwitch value={product} onChange={setProduct} />
      {NAV.map(([group, items]) => <nav key={group} aria-label={group}><p>{group}</p>
        {items.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>)}</nav>)}
      <a className="docs-gh" href="https://github.com/silent9669/chucamo-component-kit">GitHub</a>
    </aside>

    <main className="docs-main">
      <header className="docs-hero">
        <h1>Chucamo component kit</h1>
        <p>The tokens, components and patterns behind chucamo.org, in the spirit of Apple’s Human Interface Guidelines. Light, dark and system appearance.</p>
        <pre className="docs-code"><code>{'npm i https://github.com/silent9669/chucamo-component-kit/archive/refs/tags/v1.0.0.tar.gz\n\nimport \'chucamo-component-kit/styles.css\';\nimport { Button, Card, Segmented } from \'chucamo-component-kit\';'}</code></pre>
      </header>

      <Section id="colors" title="Color" lead="Every color is a CSS variable, so dark mode only swaps the values.">
        {TOKENS.map(([group, list]) => <div key={group} className="docs-swatches"><h3>{group}</h3>
          <div>{list.map(([token, label]) => <figure key={token}><i style={{ background: `var(${token})` }} /><figcaption><b>{label}</b><code>{token}</code></figcaption></figure>)}</div></div>)}
      </Section>

      <Section id="type" title="Typography" lead="The system font: SF Pro on Apple devices, Inter, Be Vietnam Pro or Segoe UI elsewhere. All of them render Vietnamese.">
        <div className="docs-type">
          {[['Large title', 34, 700, 'Vocabulary'], ['Title', 28, 700, 'Error Logs'], ['Headline', 17, 600, 'Words to look at'], ['Body', 15, 400, 'Save a missed question from any result.'], ['Callout', 13, 500, '8 words · 1 mature'], ['Caption', 12, 500, 'Last added 12/8/2026']].map(([name, px, weight, text]) =>
            <div key={name}><small>{name} · {px}/{weight}</small><span style={{ fontSize: px, fontWeight: weight, letterSpacing: px > 20 ? '-0.022em' : '-0.01em' }}>{text}</span></div>)}
        </div>
      </Section>

      <Section id="shape" title="Radius & depth" lead="Continuous rounded corners, hairline edges instead of borders, and soft layered shadows.">
        <div className="docs-shapes">
          {[['--ck-radius-sm', 'sm 8'], ['--ck-radius', 'md 12'], ['--ck-radius-lg', 'lg 20'], ['--ck-radius-xl', 'xl 28']].map(([token, label]) => <div key={token} style={{ borderRadius: `var(${token})` }}>{label}</div>)}
          {[['--ck-shadow-1', 'Shadow 1'], ['--ck-shadow-2', 'Shadow 2'], ['--ck-shadow-3', 'Shadow 3']].map(([token, label]) => <div key={token} style={{ boxShadow: `var(${token})` }}>{label}</div>)}
        </div>
      </Section>

      <Section id="motion" title="Motion" lead="Short, spring-like and interruptible. Everything stops for people who reduce motion.">
        <Demo code={"--ck-ease: cubic-bezier(.32, .72, 0, 1);  /* iOS sheet curve */\n--ck-fast: 140ms;  --ck-base: 220ms;\n\nburst({ x, y });  // confetti on a finished session"}>
          <Button onClick={event => burst({ x: event.clientX, y: event.clientY })}>Play confetti</Button>
          <div className="ck-stagger docs-stagger" key={String(flipped)}>{[1, 2, 3, 4].map(n => <span key={n} />)}</div>
          <Button variant="secondary" onClick={() => setFlipped(!flipped)}>Replay stagger</Button>
        </Demo>
      </Section>

      <Section id="icons" title="Icons" lead="Apple does not license SF Symbols for the web, so the app uses Lucide: thin, rounded strokes close to SF Symbols. Each icon sits in a tile tinted by what it means: yellow trophy for mastery, orange flame for streaks, green check for done, blue for review, red target for accuracy.">
        <Demo>
          {[['blue', <RotateCcw />], ['green', <Check />], ['yellow', <Trophy />], ['orange', <Flame />], ['red', <Target />], ['violet', <CalendarDays />], ['teal', <Timer />], ['rose', <BookOpen />], ['neutral', <Layers />]].map(([tone, icon]) =>
            <div key={tone} className="docs-tile"><IconTile tone={tone} size="lg" icon={icon} /><code>{tone}</code></div>)}
        </Demo>
        <Demo code={'<IconTile tone="violet" icon={<CalendarDays />} />  // size="sm" | "md" | "lg"'}>
          {[LayoutDashboard, NotebookPen, Library, Shuffle, Upload, Search, Pencil, Trash2, Play, RotateCcw, Trophy, Clock3].map((Icon, i) => <Icon key={i} className="docs-glyph" aria-hidden="true" />)}
        </Demo>
      </Section>

      <Section id="loading" title="Loading" lead="The same loading states as chucamo.org: the mascot page loader, spinners, dots, an open-ended bar and skeletons that keep the layout steady.">
        <div className="docs-grid2">
          <Card><PageLoader src="assets/mascot-loader.svg" size={120} /></Card>
          <Card><div className="docs-stack"><div className="docs-row"><Spinner /><LoadingDots /><Button loading>Saving</Button></div><IndeterminateBar label="Translating" /><SkeletonText lines={3} /></div></Card>
        </div>
        <div className="docs-grid3" style={{ marginTop: 12 }}><SkeletonCard /><SkeletonCard /><SkeletonCard /></div>
        <pre className="docs-code docs-code--solo"><code>{'<PageLoader src="/mascot-loader.svg" />  <LoadingDots />  <IndeterminateBar />  <SkeletonText lines={3} />  <SkeletonCard />'}</code></pre>
      </Section>

      <Section id="toasts" title="Toasts" lead="Short confirmations at the bottom of the screen. They announce politely and leave on their own.">
        <Demo code={'<Toaster />  // once, near the root\ntoast({ title: \'Script copied\', tone: \'success\' });'}>
          <Button onClick={() => toast({ title: 'Script copied. Paste it into Apps Script.', tone: 'success' })}>Success</Button>
          <Button variant="secondary" onClick={() => toast('Added to “SAT words”')}>Info</Button>
          <Button variant="danger" onClick={() => toast({ title: 'Could not save. Try again.', tone: 'danger' })}>Error</Button>
        </Demo>
      </Section>

      <Section id="accordion" title="Accordion & steps">
        <div className="docs-grid2">
          <Accordion defaultOpen="a" items={[{ id: 'a', title: 'How are reviews scheduled?', content: 'Again brings a card back in minutes; Good and Easy push it days ahead.' }, { id: 'b', title: 'Can I import a list?', content: 'Paste word | meaning | definition | example, one per line.' }, { id: 'c', title: 'Does practice change my schedule?', content: 'No. Practice modes never touch your review dates.' }]} />
          <Card><div className="docs-stack"><Steps steps={['Choose sets', 'Pick a mode', 'Practise']} current={step} />
            <div className="docs-row"><Button size="sm" variant="secondary" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button><Button size="sm" disabled={step === 2} onClick={() => setStep(step + 1)}>Next</Button></div></div></Card>
        </div>
      </Section>

      <Section id="rating" title="Rating" lead="Confidence and difficulty columns in Error Logs.">
        <Demo code={'<Rating value={v} onChange={setV} label="Confidence" />'}><Rating value={stars} onChange={setStars} label="Confidence" /><Rating value={3} label="Difficulty" /></Demo>
      </Section>

      <Section id="counters" title="Counters & reveal" lead="Numbers count up when they change; sections fade in as they scroll into view. Both are instant with reduced motion.">
        <div className="docs-grid3">
          {[0, 120, 240].map((delay, i) => <Reveal key={delay} delay={delay}><Card><small className="docs-muted">{['Score', 'Words studied', 'Day streak'][i]}</small><b className="docs-big"><AnimatedNumber value={[count, 248, 18][i]} /></b></Card></Reveal>)}
        </div>
        <div className="docs-row" style={{ marginTop: 12 }}><Button size="sm" variant="secondary" onClick={() => setCount(1200 + Math.round(Math.random() * 400))}>New score</Button></div>
      </Section>

      <Section id="buttons" title="Buttons" lead="Filled for the main action, gray fill for secondary, tinted and plain for quieter actions.">
        <Demo code={'<Button>Study</Button>\n<Button variant="secondary">Edit</Button>  // tinted | ghost | danger\n<Button size="lg" count={6} icon={<Play />}>Study</Button>\n<Button loading>Saving</Button>'}>
          <Button icon={<Play />}>Primary</Button><Button variant="secondary" icon={<Pencil />}>Secondary</Button><Button variant="tinted">Tinted</Button>
          <Button variant="ghost">Ghost</Button><Button variant="danger" icon={<Trash2 />}>Delete</Button>
        </Demo>
        <Demo>
          <Button size="sm">Small</Button><Button>Medium</Button><Button size="lg" count={6} icon={<Play />}>Study</Button>
          <Button loading>Saving</Button><Button disabled>Disabled</Button><IconButton label="Edit" icon={<Pencil />} /><IconButton label="Delete" variant="danger" icon={<Trash2 />} />
        </Demo>
      </Section>

      <Section id="segmented" title="Segmented control" lead="Switches views on the same page. The white thumb slides to the selected item.">
        <Demo code={'<Segmented label="View" value={tab} onChange={setTab}\n  options={[{ value: \'mine\', label: \'My sets\', icon: <Layers /> }, ...]} />'}>
          <Segmented label="View" value={tab} onChange={setTab} options={[{ value: 'mine', label: 'My sets', icon: <Layers /> }, { value: 'library', label: 'Library', icon: <Library /> }, { value: 'practice', label: 'Practice', icon: <Shuffle /> }]} />
          <Segmented label="Words" value={size} onChange={setSize} options={['10', '20', 'All'].map(value => ({ value, label: value }))} />
        </Demo>
      </Section>

      <Section id="forms" title="Form fields" lead="Gray-filled fields that turn white with a focus ring.">
        <Demo row={false}>
          <div className="docs-form">
            <Field label="Name" htmlFor="f-name"><Input id="f-name" placeholder="e.g. Reading test 4" /></Field>
            <Field label="Section" htmlFor="f-section"><Select id="f-section"><option>Reading & Writing</option><option>Math</option></Select></Field>
            <Field label="Why I missed it" htmlFor="f-why" hint="Optional"><Textarea id="f-why" rows={3} placeholder="Read “corroborate” as contradict." /></Field>
          </div>
        </Demo>
      </Section>

      <Section id="controls" title="Checkbox, switch, radio" lead="Native inputs underneath, so keyboard and screen readers work. Labels are always visible.">
        <Demo code={'<Checkbox checked={on} onChange={setOn} label="Math" />\n<Switch checked={on} onChange={setOn} label="Daily reminder" />\n<RadioGroup name="pool" value={v} onChange={setV} options={[...]} variant="cards" />'} row={false}>
          <div className="docs-grid3">
            <div className="docs-stack"><Checkbox checked={checks.math && checks.rw} indeterminate={checks.math !== checks.rw} onChange={on => setChecks({ math: on, rw: on })} label="Both sections" />
              <Checkbox checked={checks.math} onChange={math => setChecks({ ...checks, math })} label="Math" hint="9 questions" />
              <Checkbox checked={checks.rw} onChange={rw => setChecks({ ...checks, rw })} label="Reading and Writing" hint="14 questions" /><Checkbox disabled label="Disabled" /></div>
            <div className="docs-stack"><Switch checked={notify} onChange={setNotify} label="Daily reminder" /><Switch label="Shuffle questions" /><Switch disabled checked label="Locked on" /></div>
            <RadioGroup name="demo-mode" label="Questions" value={mode} onChange={setMode} options={[{ value: 'review', label: 'To review', hint: '12 questions' }, { value: 'all', label: 'All', hint: '30 questions' }, { value: 'mastered', label: 'Mastered', hint: '18 questions' }]} />
          </div>
          <div style={{ marginTop: 16 }}><RadioGroup name="demo-cards" label="Length" variant="cards" value={mode} onChange={setMode} options={[{ value: 'review', label: '10 questions', hint: 'About 12 min' }, { value: 'all', label: '20 questions', hint: 'About 25 min' }, { value: 'mastered', label: 'All', hint: '30 questions' }]} /></div>
        </Demo>
      </Section>

      <Section id="chips" title="Chips" lead="Toggle filters and categories in place.">
        <Demo code={'<Chip selected={on} count={3} onClick={toggle}>Careless</Chip>'}>
          {[['Careless', 3], ['Concept gap', 1], ['Misread', 2], ['Time pressure', 1], ['Vocabulary', 4]].map(([name, count]) =>
            <Chip key={name} count={count} selected={chips.includes(name)} onClick={() => setChips(list => list.includes(name) ? list.filter(item => item !== name) : [...list, name])}>{name}</Chip>)}
        </Demo>
      </Section>

      <Section id="menus" title="Menus & tooltips" lead="Overflow actions go in a menu; arrow keys move, Escape closes. Tooltips name icon-only buttons.">
        <Demo code={'<Menu trigger={<IconButton label="More" icon={<Ellipsis />} />} items={[{ label: \'Rename\', icon: <Pencil />, onSelect }, \'divider\', { label: \'Delete\', danger: true }]} />'}>
          <Menu trigger={<Button variant="secondary" icon={<Ellipsis />}>Notebook</Button>} align="start" items={[{ label: 'Rename', icon: <Pencil /> }, { label: 'Export to Sheets', icon: <FileSpreadsheet /> }, { label: 'Copy link', icon: <Copy /> }, 'divider', { label: 'Delete notebook', icon: <Trash2 />, danger: true }]} />
          <Tooltip label="Edit set"><IconButton label="Edit set" icon={<Pencil />} /></Tooltip>
          <Tooltip label="Practice" side="bottom"><IconButton label="Practice" icon={<Play />} /></Tooltip>
        </Demo>
      </Section>

      <Section id="dialogs" title="Dialogs" lead="Small dialogs confirm a decision, like deleting. A medium or large size opens a window for a create or edit form; on phones it becomes a bottom sheet.">
        <Demo code={'<Dialog open={open} tone="danger" title="Delete this notebook?" onClose={close} footer={<>…</>}>…</Dialog>'}>
          <Button variant="danger" icon={<Trash2 />} onClick={() => setDialog(true)}>Delete notebook</Button>
        </Demo>
        <Demo code={'<Dialog open={open} size="md" title="Edit set" description="…" onClose={close} footer={<>…</>}>…form…</Dialog>'}>
          <Button variant="secondary" icon={<Pencil />} onClick={() => setEditor(true)}>Edit set</Button>
        </Demo>
        <Dialog open={editor} size="md" title="Edit set" description="Name, daily new cards and the cover image." onClose={() => setEditor(false)}
          footer={<><Button variant="secondary" onClick={() => setEditor(false)}>Cancel</Button><Button onClick={() => setEditor(false)}>Save</Button></>}>
          <div style={{ display: 'grid', gap: 14 }}>
            <Field label="Name" htmlFor="demo-set-name"><Input id="demo-set-name" defaultValue="SAT words · week 3" /></Field>
            <Field label="Description" htmlFor="demo-set-desc"><Textarea id="demo-set-desc" defaultValue="Words from Practice Test 4." /></Field>
          </div>
        </Dialog>
        <Dialog open={dialog} tone="danger" title="Delete “Math traps”?" onClose={() => setDialog(false)}
          footer={<><Button variant="secondary" onClick={() => setDialog(false)}>Cancel</Button><Button variant="danger" onClick={() => setDialog(false)}>Delete</Button></>}>
          Its 9 saved questions are removed. Your test results stay.
        </Dialog>
      </Section>

      <Section id="selection" title="Selection and plans" lead="SelectionBar floats over a list while rows are selected. PlanCard lays out one pricing plan.">
        <SelectionDemo />
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginTop: 24 }}>
          <PlanCard name="Free" price="0đ" period="/ month" features={['Practice tests', 'Results & Analytics']} action={<Button variant="secondary">Current plan</Button>} />
          <PlanCard name="Pro" price="99.000đ" period="/ month" badge="Popular" featured features={['Everything in Free', 'Error Logs notebooks', 'Vocabulary sets with review']} action={<Button>Upgrade</Button>} />
        </div>
      </Section>
      <Section id="layout" title="Page layout" lead="Every page uses the same frame: Page, then PageHeader (back link, title, one meta line, actions), then Toolbar (search, filters, actions), then the content in Sections.">
        <Demo code={'<Page>\n  <PageHeader back={<BackLink>My sets</BackLink>} title="Week 3" meta="24 words · 6 due" actions={<Button>Study</Button>} />\n  <Toolbar search={<SearchField …/>} filters={<><Segmented …/><FilterSelect label="Scope" …/><DateRangePicker …/></>} actions={<Button variant="secondary">Import</Button>} />\n  <Section title="Words">…</Section>\n</Page>'}>
          <div style={{ width: '100%', borderRadius: 16, boxShadow: 'inset 0 0 0 1px var(--ck-line)', overflow: 'hidden' }}>
            <Page width="full">
              <PageHeader back={<BackLink>My sets</BackLink>} title="SAT words · week 3" meta="24 words · 6 due · 10 mastered"
                actions={<><Button variant="secondary" icon={<Pencil />}>Edit</Button><Button icon={<Play />}>Study</Button></>} />
              <Toolbar search={<SearchField value={q} onChange={setQ} label="Search words" />}
                filters={<>
                  <Segmented label="Show" value={mode} onChange={setMode} options={[{ value: 'review', label: 'All' }, { value: 'due', label: 'Due' }, { value: 'new', label: 'New' }]} />
                  <FilterSelect label="Scope" value={scope} onChange={event => setScope(event.target.value)}><option value="all">All accessible content</option><option value="general">General / Individual</option><option value="class">Class: SAT Morning</option></FilterSelect>
                  <DateRangePicker label="Dates" value={range} onChange={setRange} />
                </>}
                actions={<Button variant="secondary">Import</Button>} />
              <KitSection title="Words" description="Edit any cell; changes save as you go."><Card><p style={{ margin: 0, color: 'var(--ck-ink-3)' }}>Word sheet</p></Card></KitSection>
            </Page>
          </div>
        </Demo>
      </Section>

      <Section id="search" title="Search" lead="One field for filtering a list in place. Add suggestions for a typeahead; arrow keys and Enter pick one.">
        <Demo code={'<SearchField value={q} onChange={setQ} suggestions={matches} onSelect={item => open(item)} />'}>
          <div style={{ width: 320 }}><SearchField value={q} onChange={setQ} placeholder="Search words" label="Search words"
            suggestions={q ? WORDS.filter(word => word.includes(q.toLowerCase())).slice(0, 6).map(word => ({ value: word, label: word })) : []}
            onSelect={item => { setPicked(item.value); setQ(item.value); }} /></div>
          {picked && <Badge tone="blue">Opened {picked}</Badge>}
        </Demo>
      </Section>

      <Section id="dates" title="Calendar & date picker" lead="Dates are YYYY-MM-DD strings. Arrow keys move between days; today is blue, dots mark days with activity.">
        <Demo code={'<DatePicker value={due} onChange={setDue} min="2026-12-01" clearable />\n<Calendar value={day} onChange={setDay} marks={{ "2026-12-08": true }} />'}>
          <DatePicker value={due} onChange={setDue} min="2026-12-01" placeholder="Due date" label="Due date" clearable />
          <div style={{ width: 340 }}><DateTimePicker value={deadline} onChange={setDeadline} label="Deadline" /></div>
          <Card><Calendar value={day} onChange={setDay} marks={{ '2026-12-08': true, '2026-12-09': true, '2026-12-11': true }} /></Card>
        </Demo>
      </Section>

      <Section id="files" title="File drop & copy" lead="FileDrop takes a dropped or browsed file and previews images. CopyBlock holds a prompt or script with one-tap copy.">
        <Demo code={'<FileDrop accept="image/*" preview={url} onFile={read} onClear={clear} hint="PNG, JPG or WebP" />'}>
          <div style={{ width: 360 }}><FileDrop accept="image/*" preview={image} hint="PNG, JPG or WebP · up to 5 MB" label="Add an image"
            onFile={file => { const reader = new FileReader(); reader.onload = () => setImage(reader.result); reader.readAsDataURL(file); }} onClear={() => setImage('')} /></div>
        </Demo>
        <Demo code={'<CopyBlock text={prompt} label="Copy prompt" />'}>
          <div style={{ width: 420, maxWidth: '100%' }}><CopyBlock label="Copy prompt" text={'Make a vocabulary list for SAT reading.\nReturn JSON only:\n{ "words": [{ "term": "", "meaning": "", "definition": "", "example": "" }] }'} /></div>
        </Demo>
      </Section>

      <Section id="alerts" title="Alerts & spinner">
        <div className="docs-stack">
          <Alert tone="info" icon={<Info />} title="Tip">Highlight a word while reviewing to save it to a set.</Alert>
          <Alert tone="success" icon={<CircleCheck />}>Script copied. Paste it into Extensions › Apps Script in Google Sheets.</Alert>
          <Alert tone="warning" icon={<TriangleAlert />} action={<Button size="sm" variant="secondary">Upgrade</Button>}>Error Logs are part of Pro.</Alert>
          <Alert tone="danger" icon={<CircleAlert />} title="Could not save">Check your connection and try again.</Alert>
          <div className="docs-row"><Spinner /><span className="docs-muted">Loading…</span><Button loading>Saving</Button></div>
        </div>
      </Section>

      <Section id="navigation" title="Back, breadcrumbs, pages" lead="Every sub page starts with a way back to where you came from.">
        <Demo code={'<BackLink as={Link} to="/error-logs">Error Logs</BackLink>\n<Breadcrumbs items={[{ label: \'Vocabulary\', href: \'#\' }, { label: \'SAT words\' }]} />\n<Pagination page={page} pages={9} onChange={setPage} />'} row={false}>
          <div className="docs-stack">
            <BackLink href="#navigation">Error Logs</BackLink>
            <Breadcrumbs items={[{ label: 'Vocabulary', href: '#navigation' }, { label: 'My sets', href: '#navigation' }, { label: 'SAT words' }]} />
            <Pagination page={page} pages={9} onChange={setPage} />
          </div>
        </Demo>
      </Section>

      <Section id="display" title="Avatar, kbd, divider">
        <Demo row={false}>
          <div className="docs-row"><Avatar name="Paul Pro" /><Avatar name="Minh Mentor" size={40} /><Avatar name="Ada" size={48} /><span>Press <Kbd>Shift</Kbd> <Kbd>T</Kbd> to search</span></div>
          <Divider label="Or" />
          <p className="docs-muted">A plain divider:</p><Divider />
        </Demo>
      </Section>

      <Section id="table" title="Table" lead="For read-only lists. Editable data uses the sheet pattern below.">
        <Table rowKey={row => row.title} columns={[{ key: 'title', label: 'Test', render: row => <b>{row.title}</b> }, { key: 'status', label: 'Status', render: row => <Badge tone={row.status === 'Completed' ? 'green' : 'amber'}>{row.status}</Badge> },
          { key: 'date', label: 'Date' }, { key: 'score', label: 'Score', align: 'right' }]}
          rows={[{ title: 'Practice Test 1', status: 'Completed', date: 'Dec 8, 2026', score: '1340' }, { title: 'Mock Test (members)', status: 'In progress', date: 'Dec 7, 2026', score: '—' }]} />
      </Section>

      <Section id="badges" title="Badges" lead="Status in a word. Color is never the only signal.">
        <Demo code={'<Badge tone="green">Mastered</Badge>  // blue | green | amber | red'}>
          <Badge>New</Badge><Badge tone="blue">Learning</Badge><Badge tone="amber">Due</Badge><Badge tone="green">Mastered</Badge><Badge tone="red">Wrong</Badge>
        </Demo>
      </Section>

      <Section id="cards" title="Cards" lead="Surfaces with a hairline edge. Interactive cards lift on hover; a notebook colour is a small dot by the title.">
        <div className="docs-grid3">
          <Card><h3 className="ck-card__title">Plain card</h3><p className="docs-muted">Content on a surface.</p></Card>
          <Card interactive tabIndex={0}><h3 className="ck-card__title">Interactive</h3><p className="docs-muted">Hover or focus me.</p></Card>
          <Card><h3 className="ck-card__title"><span className="docs-dot" style={{ background: '#f43f5e' }} />With a colour dot</h3><p className="docs-muted">Notebook colour as a dot by the title.</p></Card>
        </div>
      </Section>

      <Section id="stats" title="Stats & progress">
        <div className="docs-grid4">
          <Stat accent label="Cards left today" value="12" hint="4 new · 8 due" />
          <Stat label="Retention" value="86%" hint="last 30 days" icon={<Timer />} />
          <Card className="docs-row"><Ring value={72} label="72% mastered" /><div><b>Math traps</b><Progress value={3} max={9} label="3 of 9" /></div></Card>
          <Card className="docs-row"><IconTile tone="yellow" icon={<Trophy />} /><div><small className="docs-muted">Mastered</small><b className="docs-big">40%</b></div></Card>
        </div>
      </Section>

      <Section id="empty" title="Empty & loading">
        <div className="docs-grid2">
          <EmptyState icon={<NotebookPen />} title="No notebooks yet" action={<Button icon={<Plus />}>New notebook</Button>}>Save a missed question from any result to start.</EmptyState>
          <Card><Skeleton height={18} width="60%" /><div style={{ height: 10 }} /><Skeleton height={12} /><div style={{ height: 8 }} /><Skeleton height={12} width="80%" /></Card>
        </div>
      </Section>

      <Section id="header" title="Page header" lead="Large title, then the view switch under it, then actions on the right.">
        <Demo row={false}>
          <PageHeader title="Vocabulary" actions={<><Button variant="secondary">How it works</Button><Button icon={<Plus />}>New set</Button></>}>
            <Segmented label="Vocabulary" value={tab} onChange={setTab} options={[{ value: 'mine', label: 'My sets', icon: <Layers /> }, { value: 'library', label: 'Library', icon: <Library /> }, { value: 'practice', label: 'Practice', icon: <Shuffle /> }]} />
          </PageHeader>
        </Demo>
      </Section>

      <Section id="panels" title="Panels & windows" lead="A slide-over for focused editing (a bottom sheet on phones), and a floating window that stays open while the page behind it keeps working.">
        <Demo code={'<SlideOver open={open} title="Edit set" onClose={close} footer={<Button>Save</Button>}>…</SlideOver>'}>
          <Button variant="secondary" onClick={() => setPanel(true)}>Open slide-over</Button>
          <Button variant="secondary" onClick={() => setFloating(true)}>Show floating window</Button>
        </Demo>
        <div className="docs-float-stage">{floating ? <FloatingWindow onClose={() => setFloating(false)} /> : <p className="docs-muted">Closed. Saving closes it; moving to the next question does not.</p>}</div>
      </Section>

      <Section id="theme" title="Appearance" lead="Light, Dark or System. The choice is saved in localStorage and applied as <html data-theme>.">
        <Demo code={'const { preference, setPreference } = useTheme();\n<ThemeSwitch value={preference} onChange={setPreference} />'}>
          <ThemeSwitch value={theme.preference} onChange={theme.setPreference} /><Badge>{theme.resolved}</Badge>
        </Demo>
      </Section>

      <Section id="shell" title="App shell" lead="Sidebar with grouped navigation, the appearance switch and the account row.">
        <div className="docs-shell">
          <nav>{[[LayoutDashboard, 'Dashboard'], [BookOpen, 'Practice Tests'], [Layers, 'Vocabulary', true], [NotebookPen, 'Error Logs']].map(([Icon, label, on]) => <a key={label} aria-current={on ? 'page' : undefined}><Icon aria-hidden="true" />{label}</a>)}
            <ThemeSwitch compact value={theme.preference} onChange={theme.setPreference} /><div className="docs-account"><span>P</span><b>Paul Pro<small>Pro</small></b></div></nav>
          <div className="docs-shell__page"><h3>Vocabulary</h3><Skeleton height={60} /><Skeleton height={120} /></div>
        </div>
      </Section>

      <Section id="streak" title="Streak">
        <Card className="docs-streak"><IconTile tone="orange" size="lg" icon={<Flame />} /><div><b className="docs-big">18</b> day streak<small className="docs-muted">Best 18</small></div>
          <ol>{['T', 'F', 'S', 'S', 'M', 'T', 'W'].map((day, i) => <li key={i} data-done={i < 6 ? 'true' : undefined}><span>{i < 6 && <Check />}</span>{day}</li>)}</ol></Card>
      </Section>

      <Section id="decks" title="Set table" lead="Anki-style counts. Only the pencil opens the set; Study starts a session.">
        <Card pad={false} className="docs-decks">
          <div className="docs-decks__head"><span>Set</span><span>New</span><span>Learn</span><span>Due</span><span /></div>
          {[['SAT words', '8 words · 1 mature', 4, 0, 2], ['Reading test 4', '24 words · 10 mature', 0, 3, 7]].map(([title, meta, n, l, d]) =>
            <div key={title} className="docs-decks__row"><div><b>{title}</b><small>{meta}</small></div><span className="is-new">{n}</span><span>{l}</span><span>{d}</span>
              <div><IconButton label={`Edit ${title}`} icon={<Pencil />} /><Button size="sm" icon={<Play />}>Study</Button></div></div>)}
        </Card>
      </Section>

      <Section id="heatmap" title="Activity heatmap" lead="A full year in 53 columns that shrink to fit, never scroll.">
        <Card><h3 className="docs-card-title"><IconTile tone="violet" size="sm" icon={<CalendarDays />} />Activity</h3><Heatmap /></Card>
      </Section>

      <Section id="notebooks" title="Notebook cards" lead="Error Logs: the overview tiles and the notebooks share one card shape.">
        <div className="docs-grid4">
          {[['blue', RotateCcw, 'To review', '2'], ['yellow', Trophy, 'Mastered', '0%'], ['red', Target, 'Redo accuracy', '—'], ['green', Clock3, 'Added this week', '2']].map(([tone, Icon, label, value]) =>
            <Card key={label} className="docs-row"><IconTile tone={tone} icon={<Icon />} /><div><small className="docs-muted">{label}</small><b className="docs-big">{value}</b></div></Card>)}
        </div>
        <div className="docs-grid3" style={{ marginTop: 12 }}>
          <Card interactive><h3 className="ck-card__title"><span className="docs-dot" style={{ background: '#f43f5e' }} />Words in context</h3><p className="docs-muted">2 questions · <b>2 to review</b></p><Progress value={0} label="0 mastered" />
            <div className="docs-chips docs-chips--static"><span>Vocabulary 1</span><span>Misread 1</span></div><Button size="sm" variant="tinted" icon={<Play />}>Practice</Button></Card>
          <Card interactive><h3 className="ck-card__title"><span className="docs-dot" style={{ background: '#f59e0b' }} />Math traps</h3><p className="docs-muted">0 questions</p><Progress value={0} label="Empty" /></Card>
          <Card className="docs-new"><IconTile tone="blue" size="lg" icon={<Plus />} /><b>Custom test</b><small className="docs-muted">Mix notebooks, sections and length.</small></Card>
        </div>
        <Card style={{ marginTop: 12 }}><h3 className="docs-card-title"><IconTile tone="rose" size="sm" icon={<Shapes />} />Why you miss questions</h3>
          {[['Vocabulary', 3], ['Misread', 2], ['Time pressure', 1]].map(([name, count]) => <div key={name} className="docs-bar"><span>{name}</span><Progress value={count} max={3} label={name} /><b>{count}</b></div>)}
          <h3 className="docs-card-title" style={{ marginTop: 16 }}><IconTile tone="blue" size="sm" icon={<ChartColumn />} />Added per week</h3>
          <div className="docs-weeks">{[0, 1, 0, 0, 2, 0, 1, 4].map((count, i) => <i key={i} style={{ height: `${Math.max(6, count * 25)}%` }} />)}</div>
        </Card>
      </Section>


      <Section id="exam-shell" title="Test frame" lead="ExamShell layout=&quot;ielts&quot;: timer in the middle, Settings for text size and contrast, a part banner, passage and questions side by side, and the palette pinned to the bottom. Select passage text to highlight it. The app owns time and answers; the frame only renders them.">
        <div className="docs-exam">
          <ExamShell layout="ielts"
            textSize={textSize} contrast={contrast}
            header={<ExamHeader title="Academic Reading · Test 3" subtitle="Candidate 102938" timer={<ExamTimer seconds={1715} display="minutes" />}><ExamSettings compact textSize={textSize} onTextSize={setTextSize} contrast={contrast} onContrast={setContrast} /></ExamHeader>}
            footer={<div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingRight: 10 }}><div style={{ flex: 1, minWidth: 0 }}><QuestionPalette currentId={examQ} onSelect={setExamQ} parts={[
              { label: 'Part 1', items: Array.from({ length: 13 }, (_, i) => ({ id: i + 1, label: String(i + 1), answered: !!answers[i + 1], flagged: i === 2 })) },
              { label: 'Part 2', items: Array.from({ length: 13 }, (_, i) => ({ id: i + 14, label: String(i + 14), answered: i < 4 })) },
              { label: 'Part 3', items: Array.from({ length: 14 }, (_, i) => ({ id: i + 27, label: String(i + 27) })) }]} /></div>
              <ReviewToggle flagged={examQ === 3} onChange={() => {}} />
              <ExamNav prevDisabled={examQ === 1} nextDisabled={examQ === 40} onPrev={() => setExamQ(q => Math.max(1, q - 1))} onNext={() => setExamQ(q => Math.min(40, q + 1))} onSubmit={() => {}} /></div>}>
            <PartBanner title="Part 1">Read the text and answer questions 1–13.</PartBanner>
            <SplitPane
              start={<PassagePane title="The retreat of the glaciers" subtitle="You should spend about 20 minutes on Questions 1–13." highlightable html={passage} onHighlightChange={setPassage} evidence={locate} />}
              end={<QuestionGroup range="Questions 1–3" instructions={<>Choose the correct letter, <b>A</b>, <b>B</b>, <b>C</b> or <b>D</b>.</>}>
                <QuestionItem number={1} prompt="Since the 1980s, glacier retreat has" active={examQ === 1}>
                  <ChoiceList value={answers[1]} onChange={v => setAnswer(1, v)} options={[{ value: 'A', label: 'slowed down.' }, { value: 'B', label: 'more than doubled.' }, { value: 'C', label: 'stopped in the Alps.' }, { value: 'D', label: 'been impossible to measure.' }]} />
                </QuestionItem>
              </QuestionGroup>} />
          </ExamShell>
        </div>
      </Section>

      <Section id="exam-answers" title="IELTS answer types" lead="One input per official task family. Values are plain strings (or arrays for “choose TWO”), so the app can store and mark them directly.">
        <Demo row={false} code={'<JudgementChoice kind="tfng" value={a[2]} onChange={v => set(2, v)} />\n<GapText text="Ice cores reveal {{7}} history." values={a} onChange={set} />\n<MatchingSelect number={9} prompt="Paragraph B" options={headings} />'}>
          <QuestionItem number={2} prompt="Satellites have replaced stakes as the main way to measure glaciers."><JudgementChoice kind="tfng" value={answers[2]} onChange={v => setAnswer(2, v)} /></QuestionItem>
          <QuestionItem number={3} prompt="The writer believes the retreat can be reversed."><JudgementChoice kind="ynng" value={answers[3]} onChange={v => setAnswer(3, v)} /></QuestionItem>
          <QuestionItem number="4–5" prompt="Which TWO causes does the writer mention?"><ChoiceList multiple max={2} value={answers[4] || []} onChange={v => setAnswer(4, v)} options={[{ value: 'A', label: 'Rising air temperature' }, { value: 'B', label: 'Tourism' }, { value: 'C', label: 'Less snowfall' }, { value: 'D', label: 'Volcanic dust' }, { value: 'E', label: 'Ocean currents' }]} /></QuestionItem>
          <GapText text={'Summary\nGlaciers are monitored from space by comparing surface heights. Meltwater from a {{7}} feeds rivers, and early surveys used {{8}} driven into the ice.'} values={answers} onChange={setAnswer} />
          <OptionBank title="List of Headings" options={[{ value: 'i', label: 'A faster decline' }, { value: 'ii', label: 'From stakes to satellites' }, { value: 'iii', label: 'Who pays for the damage' }]} />
          <MatchingSelect number={9} prompt="Paragraph A" options={[{ value: 'i', label: 'A faster decline', short: true }, { value: 'ii', label: '', short: true }, { value: 'iii', label: '', short: true }]} value={answers[9] || ''} onChange={v => setAnswer(9, v)} />
          <MatchingSelect number={10} prompt="Paragraph B" options={[{ value: 'i', label: '', short: true }, { value: 'ii', label: '', short: true }, { value: 'iii', label: '', short: true }]} value={answers[10] || ''} onChange={v => setAnswer(10, v)} />
        </Demo>
      </Section>

      <Section id="exam-writing" title="Writing & speaking" lead="EssayBox counts words against the task minimum (150 for Task 1, 250 for Task 2). SpeakingRecorder runs the preparation countdown, then records up to the limit and hands back the audio.">
        <Demo row={false}>
          <EssayBox value={essay} onChange={setEssay} minWords={150} rows={6} />
          <SpeakingRecorder prepSeconds={3} maxSeconds={10} allowRetry />
        </Demo>
      </Section>

      <Section id="exam-audio" title="Audio & bands" lead="In exam mode the recording plays once, with no pause or seeking, like the real Listening test. Review mode has full controls. Bands show in halves from 0 to 9.">
        <Demo row={false}>
          <AudioPlayer mode="exam" label="Part 1 recording" />
          <AudioPlayer mode="review" label="Review recording" />
          <div style={{ display: 'flex', gap: 16, alignItems: 'end', flexWrap: 'wrap' }}>
            <BandScore band={7} label="Overall" size="lg" /><BandScore band={7.5} label="Listening" /><BandScore band={6.5} label="Reading" /><BandScore band={6} label="Writing" /><BandScore band={7} label="Speaking" />
          </div>
          <QuestionGrid items={Array.from({ length: 20 }, (_, i) => ({ id: i + 1, label: String(i + 1), answered: i % 3 !== 0, flagged: i === 5 }))} currentId={examQ} onSelect={setExamQ} />
        </Demo>
      </Section>

      <Section id="ielts-review" title="Review & locate" lead="After submitting, the same test screen opens read-only: every answer shows its state, AnswerReview gives the key and the admin's explanation, and Locate marks the sentence that proves it in the passage.">
        <Demo row={false} code={'<ChoiceList readOnly value="A" correct="B" options={…} />\n<GapText readOnly text="… used {{8}} driven into the ice." values={a} review={{ 8: { status: \'wrong\', correct: \'stakes\' } }} />\n<AnswerReview status="wrong" given="A" correct="B" explanation="…" onLocate={() => setEvidence(\'more than doubled\')} />\n<PassagePane html={passage} evidence={evidence} />'}>
          <QuestionItem number={1} status="wrong" prompt="Since the 1980s, glacier retreat has">
            <ChoiceList readOnly value="A" correct="B" options={[{ value: 'A', label: 'slowed down.' }, { value: 'B', label: 'more than doubled.' }, { value: 'C', label: 'stopped in the Alps.' }, { value: 'D', label: 'been impossible to measure.' }]} />
            <AnswerReview status="wrong" given="A" correct="B" defaultOpen onLocate={() => setLocate('that pace has more than doubled')} explanation={'Paragraph A: "Since the 1980s, that pace has more than doubled." "Modest pace" before 1980 rules out A.'} />
          </QuestionItem>
          <QuestionItem number={2} status="correct" prompt="Satellites have replaced stakes as the main way to measure glaciers.">
            <JudgementChoice readOnly kind="tfng" value="TRUE" correct="TRUE" />
            <AnswerReview status="correct" correct="TRUE" onLocate={() => setLocate('today, satellites compare surface heights')} />
          </QuestionItem>
          <GapText readOnly text={'Early surveys used {{8}} driven into the ice, and {{9}} now compare heights.'} values={{ 8: 'poles', 9: 'satellites' }} review={{ 8: { status: 'wrong', correct: 'stakes' }, 9: { status: 'correct' } }} />
          <MatchingSelect number={10} prompt="Paragraph B" readOnly status="wrong" correct="ii" value="i" options={[{ value: 'i', label: '', short: true }, { value: 'ii', label: '', short: true }]} />
          <p className="docs-note">Locate scrolls the passage in the test frame above and marks the sentence.</p>
        </Demo>
      </Section>

      <Section id="ielts-study" title="Results & study" lead="Type, not tiles: the band profile shows each skill against the target, accuracy by question type lists the weakest first, and the paper grid lays out the catalogue as rows with one cell per skill.">
        <Demo row={false} code={'<ResultSummary band={7} raw={31} total={40} timeSpent={3320} parts={[…]} />\n<BandProfile overall={6.5} target={7} skills={[{ key: \'listening\', label: \'Listening\', band: 7.5 }, …]} />\n<TypeAccuracy rows={[{ key: \'tfng\', label: \'True / False / Not given\', correct: 9, total: 20 }, …]} onSelect={…} />\n<PaperGrid skills={…} rows={…} renderLink={(cell, props) => <Link to={cell.to} {...props} />} />'}>
          <Card><ResultSummary band={7} raw={31} total={40} timeSpent={3320} parts={[{ label: 'Passage 1', correct: 11, total: 13 }, { label: 'Passage 2', correct: 10, total: 13 }, { label: 'Passage 3', correct: 10, total: 14 }]} /></Card>
          <div className="docs-grid-2">
            <Card><BandProfile overall={6.5} target={7} skills={[{ key: 'l', label: 'Listening', band: 7.5 }, { key: 'r', label: 'Reading', band: 7 }, { key: 'w', label: 'Writing', band: 5.5 }, { key: 's', label: 'Speaking', band: null }]} /></Card>
            <Card><TypeAccuracy onSelect={() => toast('Practice set opened')} rows={[{ key: 'tfng', label: 'True / False / Not given', correct: 9, total: 20 }, { key: 'heading', label: 'Matching headings', correct: 6, total: 14 }, { key: 'mcq', label: 'Multiple choice', correct: 17, total: 21 }, { key: 'gap', label: 'Completion', correct: 25, total: 31 }]} /></Card>
          </div>
          <PaperGrid onOpen={(row, skill) => toast(`${row.title}: ${skill}`)} skills={[{ key: 'listening', label: 'Listening' }, { key: 'reading', label: 'Reading' }, { key: 'writing', label: 'Writing' }, { key: 'speaking', label: 'Speaking' }]} rows={[
            { id: 1, title: 'Test 1', meta: 'Cambridge 18 · Academic', cells: { listening: { state: 'done', band: 7.5 }, reading: { state: 'continue' }, writing: { state: 'waiting' }, speaking: { state: 'start' } } },
            { id: 2, title: 'Test 2', meta: 'Cambridge 18 · Academic', cells: { listening: { state: 'start' }, reading: { state: 'start' }, writing: { state: 'locked' }, speaking: { state: 'none' } } }]} />
          <CriteriaScores criteria={[['task', 'Task response'], ['cc', 'Coherence and cohesion'], ['lr', 'Lexical resource'], ['gra', 'Grammar']]} value={criteria} onChange={setCriteria} />
          <CriteriaScores readOnly criteria={[['task', 'Task response'], ['cc', 'Coherence and cohesion'], ['lr', 'Lexical resource'], ['gra', 'Grammar']]} value={{ task: 6, cc: 6, lr: 5, gra: 6 }} />
        </Demo>
      </Section>

      <Section id="sat" title="Bluebook pieces" lead="The digital SAT question header (number, Mark for Review, answer eliminator), answers with strike-out, the student-produced response with its preview, the Question X of Y navigator and the score.">
        <Demo row={false} code={'<SatQuestionHeader number={3} flagged={f} onFlag={setF} eliminating={e} onEliminating={setE} />\n<SatAnswerList options={…} value={v} onChange={setV} eliminating={e} eliminated={x} onEliminate={setX} />\n<SatGridIn value={g} onChange={setG} />\n<SatQuestionNavigator items={…} currentId={3} onSelect={…} onReview={…} />'}>
          <SatQuestionHeader number={3} flagged={satFlag} onFlag={setSatFlag} eliminating={satElim} onEliminating={setSatElim} />
          <SatAnswerList value={satAnswer} onChange={setSatAnswer} eliminating={satElim} eliminated={satStruck} onEliminate={setSatStruck} options={[{ value: 'A', label: 'to emphasize a contrast' }, { value: 'B', label: 'to introduce an example' }, { value: 'C', label: 'to restate a claim' }, { value: 'D', label: 'to question a finding' }]} />
          <SatGridIn value={gridIn} onChange={setGridIn} />
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 300 }}><SatQuestionNavigator title="Section 1, Module 2: Math" currentId={3} onSelect={() => {}} onReview={() => {}} items={Array.from({ length: 22 }, (_, i) => ({ id: i + 1, label: String(i + 1), answered: i % 4 !== 1, flagged: i === 6 }))} /></div>
          <SatScore total={1420} readingWriting={690} math={730} />
        </Demo>
      </Section>

      <Section id="study" title="Study card" lead="Show the answer, then rate it. Good is the default; Again brings the card back in minutes.">
        <div className="docs-study">
          <button type="button" className="docs-flash" onClick={() => setFlipped(!flipped)} aria-label="Flip card">
            <Badge tone="amber">Review</Badge><b>corroborate</b>{flipped && <span>chứng thực</span>}</button>
          {flipped ? <div className="docs-rate">{[['10m', 'Again'], ['2d', 'Hard'], ['3d', 'Good'], ['4d', 'Easy']].map(([when, label]) =>
            <button key={label} type="button" data-good={label === 'Good' ? 'true' : undefined} onClick={() => setFlipped(false)}><small>{when}</small>{label}</button>)}</div>
            : <Button size="lg" onClick={() => setFlipped(true)}>Show answer</Button>}
        </div>
      </Section>

      <Section id="sheet" title="Sheet" lead="Spreadsheet-style tables for words and saved questions; click a cell to edit.">
        <Card pad={false} className="docs-sheet">
          <table><thead><tr><th>#</th><th>Word</th><th>Meaning</th><th>Status</th></tr></thead>
            <tbody>{[['pragmatic', 'thực dụng', 'New'], ['scrutinize', 'xem xét kỹ', 'Learning'], ['meticulous', 'tỉ mỉ', 'Mastered'], ['mitigate', 'giảm nhẹ', 'Due']].map(([word, meaning, status], i) =>
              <tr key={word}><td>{i + 1}</td><td contentEditable suppressContentEditableWarning><b>{word}</b></td><td contentEditable suppressContentEditableWarning>{meaning}</td>
                <td><Badge tone={{ New: undefined, Learning: 'blue', Mastered: 'green', Due: 'amber' }[status]}>{status}</Badge></td></tr>)}</tbody></table>
        </Card>
      </Section>
    </main>

    <Toaster />
    <SlideOver open={panel} title="Edit set" onClose={() => setPanel(false)} footer={<><Button variant="secondary" onClick={() => setPanel(false)}>Cancel</Button><Button onClick={() => setPanel(false)}>Save</Button></>}>
      <Field label="Name" htmlFor="p-name"><Input id="p-name" defaultValue="SAT words" /></Field>
    </SlideOver>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
