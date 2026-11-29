import fs from 'fs';
import path from 'path';

console.log('--- IRA TECH PRODUCTION READINESS VERIFICATION ---');

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist directory does not exist. Run npm run build first.');
  process.exit(1);
}

// 1. Check critical public assets
const requiredFiles = [
  'index.html',
  'robots.txt',
  'sitemap.xml',
  'logo/logo-light.svg',
  'logo/logo-dark.svg',
  'logo/monogram.svg',
  'logo/concept-1/svg/monogram-gold.svg',
  'logo/concept-1/png/favicon-32x32.png',
  'logo/concept-1/png/icon-512x512.png',
];

let missing = 0;
for (const rel of requiredFiles) {
  const full = path.join(distDir, rel);
  if (!fs.existsSync(full)) {
    console.error(`[FAIL] Missing asset in dist: ${rel}`);
    missing++;
  } else {
    console.log(`[PASS] Found asset: ${rel} (${fs.statSync(full).size} bytes)`);
  }
}

// 2. Validate robots.txt
const robotsContent = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
if (robotsContent.includes('Sitemap: https://iratech.agency/sitemap.xml')) {
  console.log('[PASS] robots.txt contains valid Sitemap directive');
} else {
  console.error('[FAIL] robots.txt is missing Sitemap directive');
  missing++;
}

// 3. Validate sitemap.xml
const sitemapContent = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const expectedRoutes = [
  'https://iratech.agency/',
  'https://iratech.agency/about',
  'https://iratech.agency/services',
  'https://iratech.agency/industries',
  'https://iratech.agency/portfolio',
  'https://iratech.agency/contact',
  'https://iratech.agency/privacy',
  'https://iratech.agency/terms',
];

for (const r of expectedRoutes) {
  if (sitemapContent.includes(`<loc>${r}</loc>`)) {
    console.log(`[PASS] sitemap.xml includes route: ${r}`);
  } else {
    console.error(`[FAIL] sitemap.xml missing route: ${r}`);
    missing++;
  }
}

// 4. Validate index.html tags
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const requiredTags = [
  '<title>IRA TECH — Digital Solutions. Built for Growth.</title>',
  'name="description"',
  'name="theme-color"',
  'fonts.googleapis.com',
  'Manrope',
  'Inter',
];

for (const t of requiredTags) {
  if (indexHtml.includes(t)) {
    console.log(`[PASS] index.html includes: ${t}`);
  } else {
    console.error(`[FAIL] index.html missing: ${t}`);
    missing++;
  }
}

if (missing === 0) {
  console.log('\n>>> ALL PRODUCTION READINESS CHECKS PASSED (0 ERRORS) <<<');
} else {
  console.error(`\n>>> FAILED WITH ${missing} ISSUES <<<`);
  process.exit(1);
}

