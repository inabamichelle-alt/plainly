// Builds one self-contained page: dist/index.html
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
const r = await build({ entryPoints: ['src/main.jsx'], bundle: true, minify: true, write: false, outdir: 'dist', jsx: 'automatic', jsxImportSource: 'preact', loader: { '.woff2': 'dataurl', '.json': 'json' }, target: ['es2021', 'safari15'], charset: 'utf8', legalComments: 'none' });
const js = r.outputFiles.find((f) => f.path.endsWith('.js')).text.replace(/<\/script/g, '<\\/script'), css = r.outputFiles.find((f) => f.path.endsWith('.css')).text;
const html = readFileSync('src/index.html', 'utf8').replace('/*CSS*/', () => css).replace('/*JS*/', () => js).replace('/*POSTCODES*/', () => readFileSync('src/postcodes.json', 'utf8'));
mkdirSync('dist', { recursive: true }); writeFileSync('dist/index.html', html); console.log('dist/index.html', Math.round(html.length / 1024) + ' KB');
