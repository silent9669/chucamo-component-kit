import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeSwitch, useTheme, Badge, Button, Card, EmptyState, Field, Input, PageHeader, Progress, Ring, Segmented, SlideOver, Stat, Skeleton, burst } from '../src/index.js';

function Demo() {
  const [tab, setTab] = useState('mine');
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  return <main style={{ maxWidth: 1040, margin: '0 auto', padding: 32, display: 'grid', gap: 24 }}>
    <PageHeader title="Chucamo component kit" subtitle="Tokens, controls and motion for the Chucamo web app"
      actions={<><ThemeSwitch value={theme.preference} onChange={theme.setPreference} /><Button variant="secondary" onClick={() => setOpen(true)}>Open panel</Button><Button onClick={event => burst({ x: event.clientX, y: event.clientY })}>Celebrate</Button></>} />
    <Segmented label="View" value={tab} onChange={setTab} options={[{ value: 'mine', label: 'My sets' }, { value: 'library', label: 'Library' }, { value: 'practice', label: 'Practice' }]} />
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="tinted">Tinted</Button><Button variant="ghost">Ghost</Button>
      <Button variant="danger">Delete</Button><Button loading>Saving</Button><Button size="sm">Small</Button><Button size="lg" count={6}>Study</Button>
    </div>
    <div className="ck-stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12 }}>
      <Stat accent label="Cards left today" value="12" hint="4 new · 8 due" /><Stat label="Streak" value="18 days" hint="Best 21" /><Stat label="Retention" value="86%" hint="last 30 days" />
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 12 }}>
      <Card interactive><p className="ck-card__title">Words in context</p><p className="ck-card__sub">6 to review · 9 questions</p><div style={{ marginTop: 12 }}><Progress value={3} max={9} label="Mastered" /></div></Card>
      <Card><div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Ring value={72} /><div><p className="ck-card__title">Math traps</p><Badge tone="amber">3 to review</Badge></div></div></Card>
      <Card><Skeleton height={14} width="60%" /><div style={{ height: 8 }} /><Skeleton height={14} /></Card>
    </div>
    <EmptyState title="No notebooks yet" action={<Button>New notebook</Button>}>Save a missed question from any result to start.</EmptyState>
    <SlideOver open={open} onClose={() => setOpen(false)} title="Save to Error Log" footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button>Save</Button></>}>
      <Field label="Why I missed it" htmlFor="why"><Input id="why" placeholder="Misread the question" /></Field>
    </SlideOver>
  </main>;
}
createRoot(document.getElementById('root')).render(<Demo />);
