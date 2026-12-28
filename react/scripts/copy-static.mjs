// After `vite build`: copy images to dist/assets and write dist/styles.css (tokens + components).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pkg = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(pkg, 'src');
const dist = path.join(pkg, 'dist');
fs.cpSync(path.join(src, 'assets'), path.join(dist, 'assets'), { recursive: true, filter: f => !f.endsWith('.ts') });
const css = ['tokens.css', 'components.css', 'extensions.css'].map(f => fs.readFileSync(path.join(src, 'styles', f), 'utf8')).join('\n')
  .replace(/url\((['"]?)\.\.\/assets\//g, 'url($1./assets/');
fs.writeFileSync(path.join(dist, 'styles.css'), css);
console.log('dist/styles.css', css.length, 'bytes; assets copied');
