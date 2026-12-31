// Step 1: all example questions in one file for the Python steps. Usage: node matcher/mind-1-examples.mjs
import { writeFileSync, readFileSync } from 'fs'; import { load, own, DIR } from './data.mjs';
import { build } from 'esbuild';
const STAGE = 3, r = await build({ entryPoints: [new URL('../src/words.js', import.meta.url).pathname], bundle: true, write: false, format: 'esm', platform: 'node', jsx: 'automatic', jsxImportSource: 'preact', loader: { '.json': 'json' } });
const { words } = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
const all = [...load('train').map((e) => ({ ...e, part: 'train' })), ...own(STAGE).map((e) => ({ ...e, part: 'own' })), ...load('test').map((e) => ({ ...e, part: 'test' }))].map((e) => ({ ...e, w: words(e.q) })), sets = JSON.parse(readFileSync(new URL('../test/questions.json', import.meta.url)));
writeFileSync(DIR + '/data.json', JSON.stringify(all)); writeFileSync(DIR + '/sets.json', JSON.stringify(Object.entries(sets).flatMap(([k, s]) => [...s.questions.map(([q, set]) => ({ s: k, q, set })), ...s.unrelated.map((q) => ({ s: k, q, set: ['OFF'] }))]))); console.log(all.length, 'examples');
