#!/usr/bin/env node
// npx chucamo-kit init               adds a pointer to this guide in ./AGENTS.md (once)
// npx chucamo-kit component <Name>   prints that component's section of the guide
// npx chucamo-kit guide              prints the whole guide (overview and every layer)
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = rel => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8');
const guideDir = fileURLToPath(new URL('../guide/', import.meta.url));
const layers = readdirSync(guideDir).filter(f => f.endsWith('.md')).map(f => read(`../guide/${f}`));
const guide = [read('../GUIDE.md'), ...layers].join('\n\n');
const [command, name] = process.argv.slice(2);
const MARK = '<!-- chucamo-component-kit -->';

if (command === 'init') {
  const target = 'AGENTS.md';
  const current = existsSync(target) ? readFileSync(target, 'utf8') : '# AGENTS.md\n';
  if (current.includes(MARK)) { console.log('AGENTS.md already points to the kit guide.'); process.exit(0); }
  const block = `\n${MARK}\n## UI kit\n- Build UI with chucamo-component-kit. Read node_modules/chucamo-component-kit/GUIDE.md first (rules, tokens, layers); per-layer reference in guide/core.md, exam.md, ielts.md, sat.md.\n- Imports: core and exam frame from \`chucamo-component-kit\`, IELTS from \`chucamo-component-kit/ielts\`, SAT from \`chucamo-component-kit/sat\`.\n- Look up a component: \`npx chucamo-kit component <Name>\`.\n`;
  writeFileSync(target, current.trimEnd() + '\n' + block);
  console.log('Added the kit guide pointer to AGENTS.md.');
} else if (command === 'component' && name) {
  const lines = guide.split('\n');
  const start = lines.findIndex(line => /^### /.test(line) && line.slice(4).split(/[ ,]+/).includes(name));
  const mentions = lines.filter(line => line.includes('`' + name));
  if (start < 0 && mentions.length) { console.log(mentions.join('\n')); process.exit(0); }
  if (start < 0) { console.error(`No section for ${name}. Sections: ${lines.filter(l => l.startsWith('### ')).map(l => l.slice(4)).join(' · ')}`); process.exit(1); }
  const end = lines.findIndex((line, i) => i > start && /^#{2,3} /.test(line));
  console.log(lines.slice(start, end < 0 ? undefined : end).join('\n').trim());
} else if (command === 'guide') {
  console.log(guide);
} else {
  console.log('Usage: chucamo-kit init | component <Name> | guide');
}
