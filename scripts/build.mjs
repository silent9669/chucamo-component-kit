// Builds dist/ (ESM, CJS, styles.css). dist/ is committed so the app can install the kit straight from GitHub.
import { build, context } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';

const shared = { entryPoints: ['src/index.js'], bundle: true, jsx: 'automatic', loader: { '.js': 'jsx' }, external: ['react', 'react-dom', 'react/jsx-runtime'], target: 'es2019', logLevel: 'info' };
mkdirSync('dist', { recursive: true });
await build({ ...shared, format: 'esm', outfile: 'dist/index.js' });
await build({ ...shared, format: 'cjs', outfile: 'dist/index.cjs' });
writeFileSync('dist/styles.css', ['src/tokens.css', 'src/components.css', 'src/exam.css'].map(file => readFileSync(file, 'utf8')).join('\n'));

// GitHub Pages site in docs/: the demo bundled with React, plus the stylesheet.
if (process.argv.includes('--pages')) {
  mkdirSync('docs/dist', { recursive: true });
  writeFileSync('docs/dist/styles.css', readFileSync('dist/styles.css', 'utf8'));
  writeFileSync('docs/index.html', readFileSync('demo/index.html', 'utf8'));
  writeFileSync('docs/.nojekyll', '');
  writeFileSync('docs/docs.css', readFileSync('demo/docs.css', 'utf8'));
  cpSync('demo/assets', 'docs/assets', { recursive: true });
  await build({ entryPoints: ['demo/main.js'], bundle: true, minify: true, jsx: 'automatic', loader: { '.js': 'jsx' }, define: { 'process.env.NODE_ENV': '"production"' }, outfile: 'docs/dist/demo.js', logLevel: 'info' });
}

if (process.argv.includes('--demo')) {
  mkdirSync('demo/dist', { recursive: true });
  writeFileSync('demo/dist/styles.css', readFileSync('dist/styles.css', 'utf8'));
  const ctx = await context({ entryPoints: ['demo/main.js'], bundle: true, jsx: 'automatic', loader: { '.js': 'jsx' }, outfile: 'demo/dist/demo.js', logLevel: 'info' });
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: 'demo', port: 4600 });
  console.log(`Demo on http://localhost:${port}`);
}
