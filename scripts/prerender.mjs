import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(rootDir, 'dist-server');
const serverEntryPath = path.join(serverDir, 'entry-server.js');
const templatePath = path.join(distDir, 'index.html');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSeoHead(route, structuredData, ogImageUrl) {
  const ogType = route.id === 'home' ? 'profile' : 'website';
  const imageAlt = 'Dharshanoj Thrishal - Software Engineer | AI & Full-Stack Development';
  const jsonLd = JSON.stringify(structuredData);

  return [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(route.canonical)}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="Dharshanoj Thrishal" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(route.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}

async function run() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client build template at ${templatePath}`);
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Missing SSR bundle at ${serverEntryPath}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const { render, ROUTE_LIST, buildStructuredData, OG_IMAGE_URL } = await import(
    pathToFileURL(serverEntryPath).href
  );

  for (const route of ROUTE_LIST) {
    const appHtml = render(route.id);
    const structuredData = buildStructuredData(route);
    const seoHead = buildSeoHead(route, structuredData, OG_IMAGE_URL);

    let html = template.replace(
      /<!--SEO_START-->[\s\S]*?<!--SEO_END-->/,
      `<!--SEO_START-->\n    ${seoHead}\n    <!--SEO_END-->`
    );
    html = html.replace('<!--APP_HTML-->', appHtml);

    if (route.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
      console.log(`Prerendered / -> dist/index.html (${appHtml.length} chars)`);
    } else {
      const routeDir = path.join(distDir, route.path.replace(/^\/+/, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
      console.log(
        `Prerendered ${route.path} -> dist/${route.path.replace(/^\/+/, '')}/index.html (${appHtml.length} chars)`
      );
    }
  }

  fs.rmSync(serverDir, { recursive: true, force: true });
  console.log('Prerender complete. Cleaned up dist-server/.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
