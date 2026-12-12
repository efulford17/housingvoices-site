// Preview only: turn root-relative links into relative file links so the static build
// works when served from a sub-path (the private preview). Not used for production.
import fs from 'node:fs'; import path from 'node:path';
const dist = path.resolve(process.argv[2]);
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const target = (u) => {
  const [p, hash = ''] = u.split('#');
  let f = p === '/' ? 'index.html' : p.slice(1);
  if (!path.extname(f)) f += '.html';
  return [f, hash ? '#' + hash : ''];
};
for (const file of walk(dist)) {
  const ext = path.extname(file); if (!['.html', '.css'].includes(ext)) continue;
  const dir = path.dirname(path.relative(dist, file));
  const rel = (u) => { const [f, h] = target(u); let r = path.relative(dir, f) || path.basename(f); return r + h; };
  let s = fs.readFileSync(file, 'utf8');
  s = s.replace(/(href|src)="(\/(?!\/)[^"]*)"/g, (_, a, u) => `${a}="${rel(u)}"`)
       .replace(/url\((\/(?!\/)[^)]*)\)/g, (_, u) => `url(${rel(u)})`)
       .replace(/url=(\/(?!\/)[^"]*)"/g, (_, u) => `url=${rel(u)}"`);
  fs.writeFileSync(file, s);
}
console.log('relativized', dist);
