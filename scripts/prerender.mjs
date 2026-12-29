import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(rootDir, 'dist-server');
const serverEntryPath = path.join(serverDir, 'entry-server.js');
const templatePath = path.join(distDir, 'index.html');
const todayIso = new Date().toISOString().slice(0, 10);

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
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1344" />`,
    `<meta property="og:image:height" content="756" />`,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}

function buildSitemapXml(routes) {
  const entries = routes
    .map(
      (route) => `  <url>
    <loc>${escapeHtml(route.canonical)}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${escapeHtml(route.changefreq)}</changefreq>
    <priority>${escapeHtml(route.priority)}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function build404Html(template, notFoundBody) {
  const notFoundHead = [
    `<title>Page Not Found | Dharshanoj Thrishal</title>`,
    `<meta name="description" content="The requested page could not be found on Dharshanoj Thrishal's portfolio website." />`,
  ].join('\n    ');

  let html = template.replace(
    /<meta name="robots" content="[^"]*"\s*\/>/,
    '<meta name="robots" content="noindex, follow" />'
  );
  html = html.replace(
    /<!--SEO_START-->[\s\S]*?<!--SEO_END-->/,
    `<!--SEO_START-->\n    ${notFoundHead}\n    <!--SEO_END-->`
  );
  // Remove client bundle script so React does not hydrate/replace the static 404 page with Home
  html = html.replace(/<script type="module"[^>]*><\/script>\s*/g, '');
  html = html.replace('<!--APP_HTML-->', notFoundBody);
  return html;
}

async function run() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client build template at ${templatePath}`);
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Missing SSR bundle at ${serverEntryPath}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const { render, renderNotFound, ROUTE_LIST, buildStructuredData, OG_IMAGE_URL } = await import(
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

  // Generate custom static 404 page from components/NotFound.tsx (no canonical, noindex, follow, no React hydration override)
  const notFoundHtml = build404Html(template, renderNotFound());
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
  console.log(`Generated custom 404 -> dist/404.html (${notFoundHtml.length} chars)`);

  // Generate sitemap.xml from single source of truth (ROUTE_LIST)
  const sitemapXml = buildSitemapXml(ROUTE_LIST);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`Generated sitemap.xml (${ROUTE_LIST.length} URLs, lastmod=${todayIso})`);

  fs.rmSync(serverDir, { recursive: true, force: true });
  console.log('Prerender complete. Cleaned up dist-server/.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
