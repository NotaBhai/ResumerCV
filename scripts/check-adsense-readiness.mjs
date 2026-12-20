import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const srcDir = path.join(rootDir, 'src');

const results = [];

function check(name, passed, details, level = 'ERROR') {
  results.push({ name, passed, details, level });
}

function readText(relPath) {
  const fullPath = path.join(rootDir, relPath);
  if (!fs.existsSync(fullPath)) return null;
  return fs.readFileSync(fullPath, 'utf8');
}

function walkFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full));
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

// 1. Mandatory pages
const requiredPages = [
  { route: '/about', file: 'src/app/about/page.tsx' },
  { route: '/contact', file: 'src/app/contact/page.tsx' },
  { route: '/privacy-policy', file: 'src/app/privacy-policy/page.tsx' },
  { route: '/terms-of-service', file: 'src/app/terms-of-service/page.tsx' },
  { route: '/cookie-policy', file: 'src/app/cookie-policy/page.tsx' },
  { route: '/disclaimer', file: 'src/app/disclaimer/page.tsx' },
];

for (const page of requiredPages) {
  const content = readText(page.file);
  check(
    `Page exists: ${page.route}`,
    Boolean(content && content.length > 200),
    content ? page.file : `Missing or empty: ${page.file}`
  );
}

// 2. Privacy policy AdSense disclosures
const privacyText = readText('src/app/privacy-policy/page.tsx') || '';
check(
  'Privacy Policy has AdSense & opt-out disclosures',
  privacyText.includes('Google AdSense') &&
    privacyText.includes('adssettings.google.com') &&
    privacyText.includes('aboutads.info'),
  'Checks for Google AdSense, adssettings.google.com, and aboutads.info disclosures'
);

// 3. Footer navigation links
const footerText = readText('src/components/layout/Footer.tsx') || '';
const missingFooterLinks = requiredPages
  .map((p) => p.route)
  .filter((route) => !footerText.includes(`'${route}'`) && !footerText.includes(`"${route}"`));
check(
  'Footer links to all trust & legal pages',
  missingFooterLinks.length === 0,
  missingFooterLinks.length === 0
    ? 'All 6 routes linked in Footer.tsx'
    : `Missing in Footer.tsx: ${missingFooterLinks.join(', ')}`
);

// 4. Sitemap coverage
const sitemapText = readText('src/app/sitemap.ts') || '';
const missingSitemapRoutes = requiredPages
  .map((p) => p.route)
  .filter((route) => !sitemapText.includes(route));
check(
  'Sitemap includes all trust & legal pages',
  missingSitemapRoutes.length === 0,
  missingSitemapRoutes.length === 0
    ? 'All 6 routes present in src/app/sitemap.ts'
    : `Missing in sitemap.ts: ${missingSitemapRoutes.join(', ')}`
);

// 5. Robots.ts allows Google & AdSense crawlers
const robotsText = readText('src/app/robots.ts') || '';
check(
  'robots.ts allows Mediapartners-Google and AdsBot-Google',
  robotsText.includes('Mediapartners-Google') && robotsText.includes('AdsBot-Google'),
  'Checks crawler rules in src/app/robots.ts'
);

// 6. ads.txt route
const adsTxtRoute = readText('src/app/ads.txt/route.ts');
check(
  'ads.txt endpoint exists',
  Boolean(adsTxtRoute),
  adsTxtRoute ? 'src/app/ads.txt/route.ts found' : 'Missing src/app/ads.txt/route.ts'
);

// 7. Cookie consent mounted in layout
const layoutText = readText('src/app/layout.tsx') || '';
const consentComponent = readText('src/components/layout/CookieConsent.tsx');
check(
  'Cookie Consent banner implemented & mounted',
  Boolean(consentComponent && layoutText.includes('CookieConsent')),
  'src/components/layout/CookieConsent.tsx mounted in src/app/layout.tsx'
);

// 8. No dummy "Ad Space (AdSense / Affiliate)" placeholders in src/
const allSrcFiles = walkFiles(srcDir);
const placeholderHits = [];
for (const file of allSrcFiles) {
  const txt = fs.readFileSync(file, 'utf8');
  if (txt.includes('Ad Space') || txt.includes('(AdSense / Affiliate)')) {
    placeholderHits.push(path.relative(rootDir, file));
  }
}
check(
  'No dummy "Ad Space" placeholders in UI code',
  placeholderHits.length === 0,
  placeholderHits.length === 0
    ? 'Clean — no dummy Ad Space placeholders found'
    : `Found dummy placeholders in: ${placeholderHits.join(', ')}`
);

// 9. AdSense Publisher ID configuration check (env var or src/lib/adsense.ts default)
let envClientId = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '').trim();
if (!envClientId) {
  for (const envFile of ['.env.local', '.env.production', '.env']) {
    const content = readText(envFile);
    if (!content) continue;
    const match = content.match(/^NEXT_PUBLIC_ADSENSE_CLIENT_ID=(.+)$/m);
    if (match && match[1].trim()) {
      envClientId = match[1].trim().replace(/^["']|["']$/g, '');
      break;
    }
  }
}
if (!envClientId) {
  const adsenseConfig = readText('src/lib/adsense.ts') || '';
  const defaultMatch = adsenseConfig.match(/DEFAULT_ADSENSE_CLIENT_ID\s*=\s*['"](ca-pub-\d{10,})['"]/);
  if (defaultMatch) {
    envClientId = defaultMatch[1];
  }
}
const hasValidClientId = /^ca-pub-\d{10,}$/.test(envClientId);
check(
  'AdSense Publisher ID configured',
  hasValidClientId,
  hasValidClientId
    ? `Configured (${envClientId})`
    : 'Not set yet — add NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX in .env.local / hosting env vars before AdSense site verification',
  'WARN'
);

// Print summary
console.log('\n=== Resumer.cv AdSense Readiness Check ===\n');
let hasErrors = false;
for (const item of results) {
  const tag = item.passed ? '[PASS]' : item.level === 'WARN' ? '[WARN]' : '[FAIL]';
  if (!item.passed && item.level === 'ERROR') hasErrors = true;
  console.log(`${tag} ${item.name} — ${item.details}`);
}
console.log('');

if (hasErrors) {
  process.exit(1);
}
