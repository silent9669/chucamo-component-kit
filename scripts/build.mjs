// Builds dist/ (ESM, CJS, styles.css). dist/ is committed so the app can install the kit straight from GitHub.
import { build, context } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';

// Three entry points: core + exam frame (index), and the exam layers 'ielts' and 'sat'; each has its own stylesheet.
const ENTRIES = { index: 'src/index.js', ielts: 'src/ielts/index.js', sat: 'src/sat/index.js' };
const STYLES = { 'styles.css': ['src/core/tokens.css', 'src/core/core.css', 'src/exam/exam.css'], 'ielts.css': ['src/ielts/ielts.css'], 'sat.css': ['src/sat/sat.css'] };
const shared = { bundle: true, jsx: 'automatic', loader: { '.js': 'jsx' }, external: ['react', 'react-dom', 'react/jsx-runtime'], target: 'es2019', logLevel: 'warning' };
mkdirSync('dist', { recursive: true });
for (const [name, entry] of Object.entries(ENTRIES)) {
  await build({ ...shared, entryPoints: [entry], format: 'esm', outfile: `dist/${name}.js` });
  await build({ ...shared, entryPoints: [entry], format: 'cjs', outfile: `dist/${name}.cjs` });
}
for (const [file, parts] of Object.entries(STYLES)) writeFileSync(`dist/${file}`, parts.map(part => readFileSync(part, 'utf8')).join('\n'));
console.log('dist: index, ielts, sat (.js, .cjs) and styles.css, ielts.css, sat.css');

// GitHub Pages site in docs/: the demo bundled with React, plus the stylesheet.
if (process.argv.includes('--pages')) {
  mkdirSync('docs/dist', { recursive: true });
  writeFileSync('docs/dist/styles.css', Object.keys(STYLES).map(file => readFileSync(`dist/${file}`, 'utf8')).join('\n'));
  writeFileSync('docs/index.html', readFileSync('demo/index.html', 'utf8'));
  writeFileSync('docs/.nojekyll', '');
  writeFileSync('docs/docs.css', readFileSync('demo/docs.css', 'utf8'));
  cpSync('demo/assets', 'docs/assets', { recursive: true });
  await build({ entryPoints: ['demo/main.js'], bundle: true, minify: true, jsx: 'automatic', loader: { '.js': 'jsx' }, define: { 'process.env.NODE_ENV': '"production"' }, outfile: 'docs/dist/demo.js', logLevel: 'info' });
}

if (process.argv.includes('--demo')) {
  mkdirSync('demo/dist', { recursive: true });
  writeFileSync('demo/dist/styles.css', Object.keys(STYLES).map(file => readFileSync(`dist/${file}`, 'utf8')).join('\n'));
  const ctx = await context({ entryPoints: ['demo/main.js'], bundle: true, jsx: 'automatic', loader: { '.js': 'jsx' }, outfile: 'demo/dist/demo.js', logLevel: 'info' });
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: 'demo', port: 4600 });
  console.log(`Demo on http://localhost:${port}`);
}
