import fs from 'fs';
import path from 'path';

const SITE_ORIGIN = 'https://www.kicchi.org';
const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found; run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');

const routes = [
  {
    route: '/about',
    title: 'About KICCHI CARE | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Learn about KICCHI CARE Reform and Reintegration CBO: our coalition story, vision, mission, Executive Committee leadership, and constitutional objectives.',
    ogImage: '/og/about.jpg',
    heading: 'A united coalition for children and families in Kisii County',
  },
  {
    route: '/programmes',
    title: 'What We Do | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Explore KICCHI CARE programmes across Kisii County: community outreach, family assessment, educational referrals, mentorship, reintegration follow-up, and safeguarding training.',
    ogImage: '/og/programmes.jpg',
    heading: 'Coordinated care, family support, and reintegration services',
  },
  {
    route: '/members',
    title: 'Member Institutions Directory | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Browse registered Kisii County Charitable Children’s Institutions in the KICCHI CARE coalition by sub-county, service, or age group.',
    ogImage: '/og/members.jpg',
    heading: 'Registered member institutions across Kisii County',
  },
  {
    route: '/members/keumbu-children-home',
    title: 'Keumbu Children Home | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Keumbu Children Home in Nyaribari Chache, Kisii County. Registered Charitable Children’s Institution providing temporary care, family tracing, and reintegration support.',
    ogImage: '/og/members.jpg',
    heading: 'Keumbu Children Home · Nyaribari Chache',
  },
  {
    route: '/members/home-of-grace-care-centre',
    title: 'Home of Grace Care Centre | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Home of Grace Care Centre in Kiogoro Ward, Nyaribari Chache. Collaborating CCI offering family strengthening, school continuity, and social work follow-up.',
    ogImage: '/og/members.jpg',
    heading: 'Home of Grace Care Centre · Kiogoro Ward',
  },
  {
    route: '/members/hope-center-kiamokama',
    title: 'Hope Center Kiamokama | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Hope Center Kiamokama in Nyaribari Masaba Sub-County. Supporting education, family tracing, and safe alternative care alongside DCS officers.',
    ogImage: '/og/members.jpg',
    heading: 'Hope Center Kiamokama · Nyaribari Masaba',
  },
  {
    route: '/members/faithful-children-home',
    title: 'Faithful Children Home | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Faithful Children Home in Kisii Central. Co-founding coalition member advancing child protection, education access, and safe reintegration.',
    ogImage: '/og/members.jpg',
    heading: 'Faithful Children Home · Kisii Central',
  },
  {
    route: '/reintegration',
    title: 'Reintegration & Alternative Care | KICCHI CARE Reform and Reintegration CBO',
    description:
      'How KICCHI CARE prioritises family-first care, safe reunification, alternative family care options under Kenyan law, and caregiver support.',
    ogImage: '/og/reintegration.jpg',
    heading: 'Safe reintegration and family-based alternative care',
  },
  {
    route: '/get-involved',
    title: 'Get Involved & Donate | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Support children and families in Kisii County via M-Pesa Paybill 522522 or KCB Bank transfer, partner as a school or church, or volunteer with safeguarding vetting.',
    ogImage: '/og/get-involved.jpg',
    heading: 'Ways to support KICCHI CARE in Kisii County',
  },
  {
    route: '/volunteer',
    title: 'Volunteer With Us | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Apply to volunteer with KICCHI CARE member institutions in Kisii County. All roles require safeguarding orientation and background vetting.',
    ogImage: '/og/get-involved.jpg',
    heading: 'Vetted volunteering with KICCHI CARE',
  },
  {
    route: '/resources',
    title: 'Governance & Resources | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Official KICCHI CARE CBO registration details (DSD/45/267/02/261519), governance framework, stewardship reporting, and constitutional objectives.',
    ogImage: '/og/resources.jpg',
    heading: 'Coalition governance & official registration',
  },
  {
    route: '/safeguarding',
    title: 'Child Safeguarding Policy (Article 9) | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Article 9 of the KICCHI CARE Constitution: zero tolerance for abuse, prompt referral, strict media consent, and mandatory volunteer vetting.',
    ogImage: '/og/safeguarding.jpg',
    heading: 'Child Safeguarding Commitment (Article 9)',
  },
  {
    route: '/privacy',
    title: 'Privacy & Data Protection | KICCHI CARE Reform and Reintegration CBO',
    description:
      'KICCHI CARE privacy notice and cookie statement aligned to the Kenya Data Protection Act, 2019.',
    ogImage: '/og/resources.jpg',
    heading: 'Privacy Policy and Cookie Notice',
  },
  {
    route: '/report',
    title: 'Report a Child Protection Concern | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Confidentially report a child protection or safeguarding concern in Kisii County. Anonymous reporting is welcome.',
    ogImage: '/og/safeguarding.jpg',
    heading: 'Report a child protection concern',
  },
  {
    route: '/contact',
    title: 'Contact Us | KICCHI CARE Reform and Reintegration CBO',
    description:
      'Contact KICCHI CARE Reform and Reintegration CBO in Kisii Central at info@kicchi.org or +254 728 032 433.',
    ogImage: '/og/contact.jpg',
    heading: 'Contact KICCHI CARE in Kisii Central',
  },
];

function escapeAttr(val) {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

for (const item of routes) {
  const canonical = `${SITE_ORIGIN}${item.route}`;
  const ogImageUrl = `${SITE_ORIGIN}${item.ogImage}`;
  const safeTitle = escapeAttr(item.title);
  const safeDesc = escapeAttr(item.description);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${ogImageUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${ogImageUrl}" />`
  );
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>/i,
    `<div id="root"><noscript><main><h1>${escapeAttr(item.heading)}</h1><p>${safeDesc}</p></main></noscript></div>`
  );

  const relPath = item.route.replace(/^\/+/, '');
  const outDir = path.join(distDir, relPath);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  fs.writeFileSync(path.join(distDir, `${relPath}.html`), html);
}

console.log(`Prerendered metadata HTML files for ${routes.length} routes.`);
