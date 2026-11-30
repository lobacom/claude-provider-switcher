import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
await mkdir(dist, { recursive: true });
await build({ entryPoints: [join(root, 'server', 'index.mjs')], outfile: join(dist, 'index.mjs'),
  bundle: true, platform: 'node', format: 'esm', target: 'node20', packages: 'bundle' });
const browser = await build({ entryPoints: [join(root, 'app', 'panel.mjs')], bundle: true,
  platform: 'browser', format: 'iife', target: 'es2022', write: false });
const source = await readFile(join(root, 'app', 'panel.html'), 'utf8');
const script = browser.outputFiles[0].text.replaceAll('</script', '<\\/script');
await writeFile(join(dist, 'panel.html'), source.replace('<!--APP_SCRIPT-->', `<script>${script}</script>`));
