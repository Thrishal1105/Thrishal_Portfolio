import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const routes = [
  { p: '/', f: path.join(distDir, 'index.html'), c: 'https://dharshanojthrishal.vercel.app/' },
  { p: '/about', f: path.join(distDir, 'about', 'index.html'), c: 'https://dharshanojthrishal.vercel.app/about' },
  { p: '/resume', f: path.join(distDir, 'resume', 'index.html'), c: 'https://dharshanojthrishal.vercel.app/resume' },
  { p: '/projects', f: path.join(distDir, 'projects', 'index.html'), c: 'https://dharshanojthrishal.vercel.app/projects' },
  { p: '/achievements', f: path.join(distDir, 'achievements', 'index.html'), c: 'https://dharshanojthrishal.vercel.app/achievements' },
  { p: '/contact', f: path.join(distDir, 'contact', 'index.html'), c: 'https://dharshanojthrishal.vercel.app/contact' },
];

const validInternal = new Set(routes.map((r) => r.p));
const titles = new Set();
const descs = new Set();
let errors = 0;

for (const r of routes) {
  if (!fs.existsSync(r.f)) {
    console.error(`FAIL ${r.p}: missing file ${r.f}`);
    errors++;
    continue;
  }
  const html = fs.readFileSync(r.f, 'utf8');
  const tMatch = [...html.matchAll(/<title>(.*?)<\/title>/g)];
  const dMatch = [...html.matchAll(/<meta name="description" content="(.*?)"/g)];
  const cMatch = [...html.matchAll(/<link rel="canonical" href="(.*?)"/g)];
  const rMatch = [...html.matchAll(/<meta name="robots" content="(.*?)"/g)];
  const h1Match = [...html.matchAll(/<h1[\s>]/g)];
  const ldMatch = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)];
  const badAlt = imgs.filter((m) => !/alt="[^"]{4,}"/.test(m[0]));
  const hrefs = [...html.matchAll(/<a\b[^>]*href="([^"]*)"/g)].map((m) => m[1]);
  const badInternal = hrefs.filter((h) => h.startsWith('/') && !validInternal.has(h));
  const emptyHrefs = hrefs.filter((h) => h === '' || h === '#');
  const targetBlankNoRel = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].filter(
    (m) => !/rel="[^"]*noopener[^"]*"/.test(m[0])
  );

  if (tMatch.length !== 1) { console.error(r.p, 'title count:', tMatch.length); errors++; }
  else {
    const t = tMatch[0][1];
    if (titles.has(t)) { console.error(r.p, 'DUPLICATE title:', t); errors++; }
    titles.add(t);
  }
  if (dMatch.length !== 1) { console.error(r.p, 'desc count:', dMatch.length); errors++; }
  else {
    const d = dMatch[0][1];
    if (descs.has(d)) { console.error(r.p, 'DUPLICATE desc:', d); errors++; }
    descs.add(d);
  }
  if (cMatch.length !== 1 || cMatch[0][1] !== r.c) { console.error(r.p, 'canonical mismatch'); errors++; }
  if (rMatch.length !== 1 || rMatch[0][1] !== 'index, follow') { console.error(r.p, 'robots meta mismatch:', rMatch); errors++; }
  if (h1Match.length !== 1) { console.error(r.p, 'h1 count:', h1Match.length); errors++; }
  if (badAlt.length > 0) { console.error(r.p, 'bad img alt:', badAlt.map((x) => x[0])); errors++; }
  if (badInternal.length > 0) { console.error(r.p, 'bad internal href:', badInternal); errors++; }
  if (emptyHrefs.length > 0) { console.error(r.p, 'empty/# href:', emptyHrefs); errors++; }
  if (targetBlankNoRel.length > 0) { console.error(r.p, 'target=_blank missing rel=noopener:', targetBlankNoRel); errors++; }
  if (/<!--APP_HTML-->/.test(html)) { console.error(r.p, 'UNREPLACED APP_HTML'); errors++; }
  if (!/property="og:image:width" content="1344"/.test(html)) { console.error(r.p, 'missing og:image:width'); errors++; }
  if (!/property="og:image:height" content="756"/.test(html)) { console.error(r.p, 'missing og:image:height'); errors++; }
  const gtmCount = [...html.matchAll(/googletagmanager\.com\/gtm\.js\?id=GTM-KGV8W4X2/g)].length;
  if (gtmCount !== 1) { console.error(r.p, 'expected exactly 1 GTM-KGV8W4X2 script, found:', gtmCount); errors++; }
  if (ldMatch.length !== 1) { console.error(r.p, 'ld+json count:', ldMatch.length); errors++; }
  else {
    const data = JSON.parse(ldMatch[0][1]);
    const types = (data['@graph'] || []).map((x) => x['@type']);
    if (!types.includes('Person') || !types.includes('ProfilePage')) {
      console.error(r.p, 'missing Person/ProfilePage in @graph:', types);
      errors++;
    }
    const person = data['@graph'].find((x) => x['@type'] === 'Person');
    if (person.name !== 'Dharshanoj Thrishal') {
      console.error(r.p, 'wrong person.name:', person.name);
      errors++;
    }
    if (person.sameAs.length !== 4 || person.sameAs.some((u) => !u.startsWith('https://'))) {
      console.error(r.p, 'unexpected sameAs:', person.sameAs);
      errors++;
    }
  }
  console.log(`PASS ${r.p} | h1=${h1Match.length} imgs=${imgs.length} links=${hrefs.length} robots="index, follow"`);
}

// Validate custom 404 page
const notFoundPath = path.join(distDir, '404.html');
if (!fs.existsSync(notFoundPath)) {
  console.error('MISSING dist/404.html');
  errors++;
} else {
  const html404 = fs.readFileSync(notFoundPath, 'utf8');
  if (!/<meta name="robots" content="noindex, follow" \/>/.test(html404)) {
    console.error('404.html missing noindex, follow meta tag');
    errors++;
  }
  if (/rel="canonical"/.test(html404)) {
    console.error('404.html should NOT have a canonical tag');
    errors++;
  }
  if (/<script type="module"/.test(html404)) {
    console.error('404.html should NOT load SPA hydration script');
    errors++;
  }
  if ([...html404.matchAll(/<h1[\s>]/g)].length !== 1) {
    console.error('404.html should have exactly 1 h1');
    errors++;
  }
  console.log('PASS /404.html | h1=1 robots="noindex, follow" no-canonical static=true');
}

// Validate vercel.json has no conflicting global X-Robots-Tag
const vercelCfg = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
const hasGlobalRobotsHeader = (vercelCfg.headers || []).some(
  (h) => h.source === '/(.*)' && (h.headers || []).some((kv) => kv.key.toLowerCase() === 'x-robots-tag')
);
if (hasGlobalRobotsHeader) {
  console.error('vercel.json has conflicting global X-Robots-Tag on /(.*)');
  errors++;
} else {
  console.log('PASS vercel.json | no conflicting global X-Robots-Tag, cleanUrls=' + vercelCfg.cleanUrls);
}

// Validate required static assets
for (const asset of ['robots.txt', 'sitemap.xml', 'favicon.svg', 'og-image.jpg']) {
  const full = path.join(distDir, asset);
  if (!fs.existsSync(full)) {
    console.error('MISSING dist/' + asset);
    errors++;
  } else {
    console.log(`PASS dist/${asset} | ${fs.statSync(full).size} bytes`);
  }
}

// Validate sitemap URLs
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (locs.length !== routes.length || locs.some((u) => u.includes('#') || !u.startsWith('https://'))) {
  console.error('Invalid sitemap URLs:', locs);
  errors++;
} else {
  console.log(`PASS sitemap.xml | ${locs.length} canonical HTTPS URLs`);
}

console.log(`TOTAL ERRORS: ${errors}`);
process.exit(errors ? 1 : 0);
