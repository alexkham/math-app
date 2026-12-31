
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execFileSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_URL = 'https://www.learnmathclass.com';
// Build folder: '.next', or the folder named in NEXT_DIST_DIR (set by deploy.sh).
const DIST = process.env.NEXT_DIST_DIR || '.next';

const excludedPages = process.argv.slice(2).map(arg => arg.replace('--', ''));

// True when the built HTML carries a robots meta tag whose content includes
// "noindex" (any attribute order, any quote style). Such pages stay out of
// the sitemap: Google may still crawl and follow them, but we do not list them.
function hasNoindexMeta(htmlPath) {
  let html;
  try {
    html = fs.readFileSync(htmlPath, 'utf8');
  } catch {
    return false;
  }
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  return metaTags.some(tag =>
    /\bname\s*=\s*["']?robots["']?/i.test(tag) &&
    /\bcontent\s*=\s*["']?[^"'>]*noindex/i.test(tag)
  );
}

// The homepage is the one page that lives in app/ (app/page.js), not in pages/.
const HOME_FILES = ['app/page.js', 'app/page.jsx', 'app/page.tsx', 'app/page.ts'];

// Data folder of the method pages. A method page is built from a dynamic file
// (pages/x/methods/[view].jsx) plus one data file from this folder, so a change
// in the data file changes the page too.
const METHOD_DATA_DIR = 'app/components/calculation-methods/data';

// Last commit date of every file under pages/ and of the method data files,
// read from git in one pass.
// File times on disk are not usable for this: git does not keep them, so after
// a pull every file it wrote carries the time of the pull, and hundreds of
// pages end up with the same lastmod. The commit date is the real change date.
let gitDates = null;
function loadGitDates() {
  if (gitDates) return gitDates;
  gitDates = new Map();
  try {
    const out = execFileSync(
      'git',
      ['-c', 'core.quotepath=off', 'log', '--format=%x00%cI', '--name-only', '--', 'pages', METHOD_DATA_DIR, ...HOME_FILES],
      { cwd: __dirname, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }
    );
    let date = null;
    for (const line of out.split('\n')) {
      if (line.startsWith('\0')) {
        date = line.slice(1).trim();
        continue;
      }
      const file = line.trim();
      // git log runs newest first, so the first date seen for a file is its latest.
      if (file && date && !gitDates.has(file)) gitDates.set(file, date);
    }
  } catch {
    // git is not available here: every page falls back to its file time below.
  }
  return gitDates;
}

// Commit date of a source file, or its file time when git does not know it
// (a new file that is not committed yet, or no git on this machine).
function fileDate(file) {
  const rel = path.relative(__dirname, file).split(path.sep).join('/');
  const committed = loadGitDates().get(rel);
  if (committed) return committed;
  return fs.statSync(file).mtime.toISOString();
}

// Method data files that a page file imports.
function methodDataFiles(pageFile) {
  const src = fs.readFileSync(pageFile, 'utf8');
  const re = new RegExp(`from\\s+['"]@/(${METHOD_DATA_DIR}/[^'"]+)['"]`, 'g');
  const files = [];
  for (const m of src.matchAll(re)) {
    const base = path.join(__dirname, m[1]);
    const hit = [base, `${base}.js`, `${base}.jsx`].find(
      f => fs.existsSync(f) && fs.statSync(f).isFile()
    );
    if (hit) files.push(hit);
  }
  return files;
}

// Latest date among several source files.
function latestFileDate(files) {
  let best = null;
  for (const file of files) {
    const d = fileDate(file);
    if (!best || new Date(d) > new Date(best)) best = d;
  }
  return best;
}

function getSourceFileDate(route) {
  const pagesDir = path.join(__dirname, 'pages');
  const appDir = path.join(__dirname, 'app');

  // Build list of candidate source files for this route
  const cleanRoute = route === '' ? '/index' : route;
  const candidates = [
    path.join(pagesDir, `${cleanRoute}.js`),
    path.join(pagesDir, `${cleanRoute}.jsx`),
    path.join(pagesDir, `${cleanRoute}.tsx`),
    path.join(pagesDir, `${cleanRoute}.ts`),
    path.join(pagesDir, `${cleanRoute}/index.js`),
    path.join(pagesDir, `${cleanRoute}/index.jsx`),
    path.join(pagesDir, `${cleanRoute}/index.tsx`),
    path.join(pagesDir, `${cleanRoute}/index.ts`),
    path.join(appDir, `${cleanRoute}/page.js`),
    path.join(appDir, `${cleanRoute}/page.jsx`),
    path.join(appDir, `${cleanRoute}/page.tsx`),
    path.join(appDir, `${cleanRoute}/page.ts`),
    ...(route === '' ? HOME_FILES.map(f => path.join(__dirname, f)) : []),
  ];

  for (const candidate of candidates) {
    try {
      return fileDate(candidate);
    } catch {
      // File not found, try next candidate
    }
  }

  // A page built from a dynamic route (pages/x/[slug].jsx → /x/abc) has no
  // source file of its own name: use the dynamic file in its folder, and for
  // method pages also the data file it imports.
  try {
    const parent = path.join(pagesDir, path.dirname(cleanRoute));
    const dynamic = fs.readdirSync(parent).find(f => /^\[.+\]\.(jsx?|tsx?)$/.test(f));
    if (dynamic) {
      // The page changes when its dynamic file or its data file changes:
      // take the later of the two dates.
      const pageFile = path.join(parent, dynamic);
      return latestFileDate([pageFile, ...methodDataFiles(pageFile)]);
    }
  } catch {
    // No such folder, fall through
  }

  // Fallback: use the built HTML file date
  const builtHtml = path.join(__dirname, DIST, 'server', 'pages', `${cleanRoute}.html`);
  try {
    const stats = fs.statSync(builtHtml);
    return stats.mtime.toISOString();
  } catch {
    // Final fallback: current date
    return new Date().toISOString();
  }
}

(async () => {
  try {
    const { globby } = await import('globby');

    console.log('Current working directory:', process.cwd());
    console.log('Script directory:', __dirname);

    const pages = await globby([
      `${DIST}/server/pages/**/*.html`,
      `!${DIST}/server/pages/404.html`,
      `!${DIST}/server/pages/500.html`,
      `!${DIST}/server/pages/_*.html`,
    ]);

    // Ensure homepage is included
    const homepagePath = `${DIST}/server/pages/index.html`;
    if (!pages.includes(homepagePath)) {
      pages.unshift(homepagePath);
    }

    console.log('Found pages:', pages);
    console.log('Excluded pages:', excludedPages);

    if (pages.length === 0) {
      console.log('No pages found. Make sure you\'ve run "next build" before generating the sitemap.');
      return;
    }

    // Skip every built page whose HTML carries a noindex robots tag.
    const noindexPages = pages.filter(page => hasNoindexMeta(page));
    const noindexRoutes = noindexPages.map(page =>
      page.replace(`${DIST}/server/pages`, '').replace('.html', '').replace(/\/index$/, '') || '/'
    );
    console.log(`Skipped ${noindexRoutes.length} noindex page(s):`);
    noindexRoutes.forEach(route => console.log('  ', route));
    const indexablePages = pages.filter(page => !noindexPages.includes(page));

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${indexablePages
    .filter(page => !excludedPages.some(excludedPage =>
      page.endsWith(`/${excludedPage}.html`) ||
      page.includes(`/${excludedPage}/`)
    ))
    .map((page) => {
      const route = page
        .replace(`${DIST}/server/pages`, '')
        .replace('.html', '')
        .replace(/\/index/g, '');

      // Skip _index routes (malformed filenames)
      if (route.includes('/_index')) return null;

      const lastmod = getSourceFileDate(route);
      return `
  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
    })
    .filter(Boolean)
    .join('')}
</urlset>`;

    const outputPath = path.join(__dirname, 'public', 'sitemap.xml');
    fs.writeFileSync(outputPath, sitemap);
    console.log('Sitemap generated successfully!');
    console.log('Sitemap saved to:', outputPath);
  } catch (error) {
    console.error('An error occurred:', error);
  }
})();