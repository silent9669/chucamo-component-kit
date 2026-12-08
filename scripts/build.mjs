// Builds dist/ (ESM, CJS, styles.css). dist/ is committed so the app can install the kit straight from GitHub.
import { build, context } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const shared = { entryPoints: ['src/index.js'], bundle: true, jsx: 'automatic', loader: { '.js': 'jsx' }, external: ['react', 'react-dom', 'react/jsx-runtime'], target: 'es2019', logLevel: 'info' };
mkdirSync('dist', { recursive: true });
await build({ ...shared, format: 'esm', outfile: 'dist/index.js' });
await build({ ...shared, format: 'cjs', outfile: 'dist/index.cjs' });
writeFileSync('dist/styles.css', ['src/tokens.css', 'src/components.css'].map(file => readFileSync(file, 'utf8')).join('\n'));

if (process.argv.includes('--demo')) {
  mkdirSync('demo/dist', { recursive: true });
  writeFileSync('demo/dist/styles.css', readFileSync('dist/styles.css', 'utf8'));
  const ctx = await context({ entryPoints: ['demo/main.js'], bundle: true, jsx: 'automatic', loader: { '.js': 'jsx' }, outfile: 'demo/dist/demo.js', logLevel: 'info' });
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: 'demo', port: 4600 });
  console.log(`Demo on http://localhost:${port}`);
}
