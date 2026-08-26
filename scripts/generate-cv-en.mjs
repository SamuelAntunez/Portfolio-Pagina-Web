import puppeteer from 'puppeteer';
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT = join(__dirname, '..', 'public', 'Samuel_Antunez_CV_EN.pdf');

// ── DATA ──────────────────────────────────────────────────────────────────────

const personal = {
  name: 'Samuel J. Antunez L.',
  title: 'Systems Engineer',
  subtitle: 'Full Stack Developer',
  email: 'samueljoseantunez@gmail.com',
  phone: '+58 412-6049150',
  location: 'Caracas, Venezuela',
  linkedin: 'https://linkedin.com/in/samuel-antunez',
  github: 'https://github.com/SamuelAntunez',
  website: 'https://samuelantunez.vercel.app',
};

const summary = `Systems Engineer with experience in Full Stack development, specialized in building scalable Single Page Applications with Angular, Node.js and PostgreSQL following Clean Architecture, SOLID principles and clean code practices. I integrate artificial intelligence into development workflows —AI-driven development, AI Code Review, prompt engineering— to optimize productivity and code quality. Passionate about software architecture, best practices, intelligent process automation and continuous learning. Portfolio: samuelantunez.vercel.app`;

const skillCategories = [
  { category: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML / CSS'] },
  { category: 'Frameworks & Libraries', items: ['Angular', 'React', 'Node.js', 'Express.js', 'NestJS', 'RxJS'] },
  { category: 'UI, Styling & Visualization', items: ['Tailwind CSS', 'Bootstrap', 'Angular Material', 'MapLibre GL', 'Leaflet'] },
  { category: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma ORM', 'TypeORM'] },
  { category: 'Development Tools', items: ['Visual Studio Code', 'Cursor', 'Postman', 'PgAdmin', 'Git', 'Swagger'] },
  { category: 'DevOps & Platforms', items: ['Docker', 'GitHub', 'CI/CD', 'Linux', 'Windows'] },
  { category: 'AI & Automation', items: ['GitHub Copilot', 'Claude', 'OpenAI API', 'AI Pair Programming', 'AI Code Review', 'Prompt Engineering', 'AI-driven Development'] },
  { category: 'Methodologies & Architecture', items: ['Clean Architecture', 'SOLID Principles', 'Repository Pattern', 'Design Patterns', 'SCRUM'] },
];

const personalSkills = [
  'Analytical and adaptable professional with strong collaborative orientation',
  'Ability to solve complex technical problems with creativity and efficiency',
  'Effective communication and efficient time management',
  'Continuous learning and constant updating in new technologies',
  'Focus on clean, maintainable code and development best practices',
];

const languages = [
  { lang: 'Spanish', level: 'Native' },
  { lang: 'English', level: 'B2 — Upper Intermediate. Fluent technical documentation reading, English-named code writing, communication in international environments, and comprehension of advanced technical content (official docs, RFCs, stack overflow, technical blogging).' },
];

const experience = [
  {
    year: 'Jan 2026 — Present',
    title: 'Web Developer',
    institution: 'Administradora Beraca, C.A.',
    description: 'Corporate real estate web platform for property management, legal services and lead generation. Property catalog with Leaflet interactive maps, contact form with real email sending through REST API, and JWT authentication with RBAC. Responsive SPA built with Angular 17 and Clean Architecture.',
    highlights: [
      'Frontend development with Angular 17, Tailwind CSS, Angular Material and Clean Architecture with repository pattern and SOLID principles',
      'Property catalog with interactive maps (Leaflet), dynamic filters, image gallery and detail view',
      'Contact form with Clean Architecture and real email sending via Node.js worker + Resend (REST API)',
      'PostgREST integration for CRUD operations on properties, leads and JWT authentication with RBAC',
      'Docker configuration for cross-platform development and HTTP security headers',
    ],
    achievements: [
      'Implemented functional contact form with Clean Architecture: contact_messages table in PostgreSQL, custom RPC and automated email worker with Resend',
      'Migrated property module to Clean Architecture with interchangeable repository (HTTP / mock) and decoupled use cases, improving testability and code maintainability',
      'Integrated Leaflet interactive maps with scroll-controlled zoom and "get directions" link to Google Maps',
      'Fixed accessibility (a11y) issues on WhatsApp links, map markers and retry buttons in error states',
    ],
    tech: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS', 'Angular Material', 'Leaflet', 'PostgreSQL', 'PostgREST', 'Node.js', 'Resend', 'Docker'],
  },
  {
    year: 'Apr 2026 — Jul 2026',
    title: 'Integrated Payroll System (SIN)',
    institution: 'Internship Project — UNEFA',
    description: 'Full-stack system for automated institutional payroll management. RESTful backend with Node.js + Express + TypeScript under Clean Architecture (4 layers: Presentation, Application, Domain, Infrastructure) with PostgreSQL and Prisma ORM. SPA frontend with Angular 21 + Signals. Configurable payroll engine with dynamic formulas (mathjs). JWT authentication with 4 roles and complete audit trail.',
    highlights: [
      'Relational database design (14 tables, 17 FK relationships) with Prisma ORM and PostgreSQL',
      'Backend with Clean Architecture: Presentation, Application, Domain and Infrastructure layers with dependency injection',
      'Complete HR module: CRUD for coordination units, departments, positions, salary concepts and employees with position history and family dependents',
      'Configurable payroll engine with fixed concepts and dynamic formulas (mathjs) with preview before processing',
      'JWT authentication with 4 roles (SUPER_ADMIN, ADMIN, OPERATOR, USER) and rate limiting on login',
      'SPA frontend with Angular 21 + Signals, Tailwind CSS and DaisyUI',
      'Audit system that records every CRUD operation with user, IP, user-agent and timestamp',
    ],
    achievements: [
      'Successfully migrated manual Excel processes to an automated centralized system, eliminating human errors in payroll calculation and reducing processing times',
      'Clean Architecture enabled infrastructure changes without affecting business logic, improving code maintainability',
      'Complete traceability: every operation logged with who, when and from which IP — critical requirement for a public institution',
      'Dynamic formula-based payroll engine superior to static spreadsheets, allowing configuration of assignments and deductions without modifying code',
      'Project completed in 12 weeks following biweekly sprints, from domain analysis to documentation and defense',
    ],
    tech: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'JWT', 'mathjs', 'Docker', 'Tailwind CSS', 'DaisyUI'],
  },
  {
    year: 'Mar 2025 — Jun 2025',
    title: 'Web Developer — WordPress',
    institution: 'Institutional site — Milicia Bolivariana Nacional',
    description: 'Complete redesign of the institutional website with WordPress and Elementor, including new visual identity, comprehensive information gathering, and renewal of 7 functional modules. Responsive design and user experience optimization.',
    highlights: [
      'Complete institutional image redesign with WordPress and Elementor',
      'Custom responsive layout and bespoke components with custom code (HTML, CSS, JavaScript, jQuery)',
      'Renovation of 7 modules: home, institution, units, information, services, downloads and contact',
      'Implementation of services module and document download system',
      'Development of contact form and institutional social media directory nationwide',
      'Integration of chain of command and institutional organizational chart',
    ],
    achievements: [
      'Complete modernization of the institutional web presence, improving user experience and corporate image',
      'Centralization of scattered information into a unified portal with 7 functional modules, nationwide social media directory and downloads section',
      'Comprehensive institutional information gathering to completely renew each module\'s content',
    ],
    tech: ['WordPress', 'Elementor', 'PHP', 'HTML', 'CSS', 'JavaScript', 'jQuery', 'MySQL', 'Responsive Design'],
  },
];

const projects = [
  { title: 'Country SPA', desc: 'Angular SPA consuming REST Countries API with dynamic searches by name, capital and region.', tech: 'Angular · RxJS · REST API', link: 'github.com/SamuelAntunez/Country-SPA' },
  { title: 'Gifs App', desc: 'GIF search app with Angular Signals, infinite scroll and LocalStorage persistence.', tech: 'Angular · Signals · Giphy API', link: 'github.com/SamuelAntunez/Gifs-App' },
  { title: 'NOC Monitoring System', desc: 'Network service monitoring with severity-based logs, configurable alerts and layered architecture.', tech: 'Node.js · TypeScript · Clean Architecture', link: 'github.com/SamuelAntunez/Aplicacion-de-Monitoreo-NOC' },
  { title: 'Interactive Maps', desc: 'Geospatial visualization with vector maps, dynamic markers and optimized rendering.', tech: 'Angular · MapLibre GL · Signals', link: 'github.com/SamuelAntunez/Mapa-ng-maplibre-gl' },
  { title: 'nest-artemas-shop', desc: 'RESTful NestJS API for a product store with JWT authentication, TypeORM and PostgreSQL.', tech: 'NestJS · TypeORM · PostgreSQL · Docker', link: 'github.com/SamuelAntunez/nest-artemas-shop' },
  { title: 'Artemas Shop (Frontend)', desc: 'Product store frontend with Angular 22+ and Signals.', tech: 'Angular · TypeScript · Signals', link: 'github.com/SamuelAntunez/Artemas-shop' },
];

const education = [
  { title: 'Systems Engineering', institution: 'UNEFA — National Experimental University of the Armed Forces', year: '2021 — 2026', desc: 'University degree focused on software engineering, databases, networking and agile methodologies.' },
  { title: 'English Basic to Advanced', institution: 'Oxford International Center', year: '2017 — 2019', desc: 'Comprehensive English language training from basic to advanced level.' },
];

const courseGroups = [
  {
    platform: 'Udemy',
    author: 'Fernando Herrera',
    courses: [
      { title: 'Angular: From zero to expert', hours: '33.5 h', year: '2026' },
      { title: 'NodeJS: From zero to expert', hours: '37.5 h', year: '2026' },
      { title: 'Nest: Scalable Backend with Node', hours: '24 h', year: '2026' },
      { title: 'Modern JavaScript', hours: '20.5 h', year: '2025' },
    ],
  },
  {
    platform: 'Metal Code',
    author: 'Héctor de León Guevara',
    courses: [
      { title: 'C# .NET Course', hours: '7 h', year: '2026' },
      { title: '.NET Fundamentals Course', hours: '5 h', year: '2026' },
      { title: '.NET Backend Development Course', hours: '6.5 h', year: '2026' },
    ],
  },
];

// ── HTML TEMPLATE ─────────────────────────────────────────────────────────────

function html() {
  const expItems = experience.map(e => `
    <div class="exp-item">
      <div class="exp-header">
        <span class="exp-year">${e.year}</span>
        <div class="exp-title-group">
          <span class="exp-title">${e.title}</span>
          <span class="exp-institution">${e.institution}</span>
        </div>
      </div>
      <p class="exp-desc">${e.description}</p>
      <ul class="exp-list">
        ${e.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
      ${e.achievements.length ? `
        <div class="achievements">
          <span class="achievements-label">Key Achievements:</span>
          <ul class="exp-list">
            ${e.achievements.map(a => `<li>${a}</li>`).join('')}
          </ul>
        </div>
      ` : ''}
      <div class="exp-tech">
        ${e.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');

  const renderSkills = () => skillCategories.map(s => `
    <div class="skill-group">
      <span class="skill-category">${s.category}</span>
      <span class="skill-items">${s.items.join(', ')}</span>
    </div>
  `).join('');

  const renderPersonalSkills = () => `
    <ul class="soft-skills">
      ${personalSkills.map(s => `<li>${s}</li>`).join('')}
    </ul>
  `;

  const halfProjects = Math.ceil(projects.length / 2);
  const projCol1 = projects.slice(0, halfProjects);
  const projCol2 = projects.slice(halfProjects);

  const renderProjCol = (cols) => cols.map(p => `
    <div class="proj-item">
      <span class="proj-title">${p.title}</span>
      <p class="proj-desc">${p.desc}</p>
      <span class="proj-tech">${p.tech}</span>
      <span class="proj-link">${p.link}</span>
    </div>
  `).join('');

  const renderCertGroup = (g) => `
    <div class="cert-group">
      <span class="cert-group-hdr">${g.platform} · ${g.author}</span>
      ${g.courses.map(c => `
        <div class="cert-item">
          <span class="cert-title">${c.title}</span>
          <span class="cert-inst">${c.year} · ${c.hours}</span>
        </div>
      `).join('')}
    </div>
  `;

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Samuel Antunez - CV</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: 'Inter', -apple-system, sans-serif;
    font-size: 11pt;
    line-height: 1.5;
    color: #1e293b;
    background: #fff;
    width: 210mm;
    min-height: 297mm;
    padding: 0;
  }
  .page { display: flex; flex-direction: column; }
  .header {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%);
    color: #fff;
    padding: 24px 36px 18px;
    text-align: center;
  }
  .header h1 { font-size: 26pt; font-weight: 800; letter-spacing: 1px; }
  .header .subtitle { font-size: 13pt; font-weight: 400; color: #94a3b8; margin-top: 4px; }
  .header .contact-row {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px 24px;
    margin-top: 12px;
    font-size: 10pt;
    color: #cbd5e1;
  }
  .header .contact-row a {
    color: #cbd5e1;
    text-decoration: underline;
    text-underline-offset: 2px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .header .contact-row a:hover { color: #fff; }
  .header .contact-row span { display: inline-flex; align-items: center; gap: 4px; }
  .content { padding: 16px 36px 8px; }

  .section-title {
    font-size: 12pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: #1e3a5f;
    border-bottom: 2px solid #1e3a5f;
    padding-bottom: 3px;
    margin-bottom: 8px;
    margin-top: 14px;
  }
  .section-title:first-child { margin-top: 0; }

  .cols-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px 28px;
  }

  .skill-group { margin-bottom: 6px; break-inside: avoid; }
  .skill-category { font-weight: 700; font-size: 10pt; color: #1e293b; }
  .skill-items { font-size: 10pt; color: #475569; line-height: 1.5; }

  .sub-section-title { font-size: 10pt; font-weight: 700; color: #1e293b; margin-top: 10px; margin-bottom: 4px; }
  .soft-skills { list-style: none; padding: 0; margin: 0; }
  .soft-skills li {
    font-size: 10pt;
    color: #334155;
    padding-left: 14px;
    position: relative;
    line-height: 1.5;
    margin-bottom: 3px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .soft-skills li::before { content: "▸"; position: absolute; left: 0; color: #1e3a5f; }

  .lang-items { } 
  .lang-item { font-size: 10pt; margin-bottom: 4px; }
  .lang-name { font-weight: 600; }
  .lang-level { color: #475569; }

  .edu-item { margin-bottom: 10px; break-inside: avoid; }
  .edu-year { font-size: 10pt; font-weight: 600; color: #1e3a5f; display: block; }
  .edu-title { font-size: 11pt; font-weight: 600; display: block; }
  .edu-inst { font-size: 10pt; color: #64748b; display: block; }
  .edu-desc { font-size: 10pt; color: #475569; margin-top: 2px; line-height: 1.4; }

  .cert-group { break-inside: avoid; }
  .cert-group-hdr { font-size: 10pt; font-weight: 700; color: #1e3a5f; display: block; margin-bottom: 4px; }
  .cert-item { display: block; margin-bottom: 5px; break-inside: avoid; }
  .cert-title { font-size: 10pt; font-weight: 600; display: block; }
  .cert-inst { font-size: 9.5pt; color: #64748b; display: block; }

  .summary { font-size: 11pt; line-height: 1.6; color: #334155; margin-bottom: 6px; text-align: justify; }

  .exp-item { margin-bottom: 14px; }
  .exp-header { display: flex; gap: 10px; margin-bottom: 4px; }
  .exp-year { font-size: 10pt; font-weight: 600; color: #1e3a5f; white-space: nowrap; min-width: 130px; }
  .exp-title-group { flex: 1; }
  .exp-title { font-size: 12pt; font-weight: 700; display: block; }
  .exp-institution { font-size: 10pt; color: #64748b; font-weight: 500; }
  .exp-desc { font-size: 10pt; color: #475569; margin-bottom: 6px; line-height: 1.5; text-align: justify; }
  .exp-list { list-style: none; padding: 0; margin: 4px 0; }
  .exp-list li {
    font-size: 10pt;
    color: #334155;
    padding-left: 14px;
    position: relative;
    line-height: 1.5;
    margin-bottom: 2px;
  }
  .exp-list li::before { content: "▸"; position: absolute; left: 0; color: #1e3a5f; }
  .achievements { margin: 4px 0; }
  .achievements-label { font-size: 10pt; font-weight: 600; color: #1e3a5f; display: block; margin-bottom: 2px; }
  .exp-tech { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
  .tech-badge {
    font-size: 8.5pt;
    background: #e2e8f0;
    color: #334155;
    padding: 2px 8px;
    border-radius: 4px;
    font-weight: 500;
  }

  .proj-item { margin-bottom: 10px; break-inside: avoid; }
  .proj-title { font-size: 10pt; font-weight: 600; display: block; }
  .proj-desc { font-size: 9.5pt; color: #475569; line-height: 1.4; }
  .proj-tech { font-size: 9pt; color: #64748b; display: block; }
  .proj-link { font-size: 9pt; color: #2563eb; display: block; word-break: break-all; }

  /* ── Page-break control ──────────────────────────────────────────── */
  .exp-item { page-break-before: avoid; }
  .exp-list li { break-inside: avoid; }
  .achievements { break-inside: avoid; }
  .exp-tech { break-inside: avoid; }
  .proj-item { break-inside: avoid; page-break-inside: avoid; }
  .edu-item { break-inside: avoid; page-break-inside: avoid; }
  .cert-item { break-inside: avoid; page-break-inside: avoid; }
  .skill-group { break-inside: avoid; }
  .section-title { page-break-after: avoid; }
  .summary { orphans: 3; widows: 3; }

  @page { margin-top: 12mm; margin-bottom: 12mm; }
  @page :first { margin-top: 0; }

  @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
</style>
</head>
<body>
<div class="page">
  <div class="header">
    <h1>${personal.name}</h1>
    <div class="subtitle">${personal.title} · ${personal.subtitle}</div>
    <div class="contact-row">
      <span>${personal.location}</span>
      <span>${personal.email}</span>
      <span>${personal.phone}</span>
      <a href="${personal.linkedin}" target="_blank">LinkedIn</a>
      <a href="${personal.github}" target="_blank">GitHub</a>
      <a href="${personal.website}" target="_blank">Portfolio</a>
    </div>
  </div>
  <div class="content">

    <div class="section-title">Professional Profile</div>
    <p class="summary">${summary}</p>

    <div class="section-title">Skills & Abilities</div>
    ${renderSkills()}
    <div class="sub-section-title">Personal Skills</div>
    ${renderPersonalSkills()}

    <div class="section-title">Languages</div>
    <div class="lang-items">
      ${languages.map(l => `
        <div class="lang-item">
          <span class="lang-name">${l.lang}:</span>
          <span class="lang-level">${l.level}</span>
        </div>
      `).join('')}
    </div>

    <div class="section-title">Education</div>
    <div class="cols-2">
      ${education.map(e => `
        <div class="edu-item">
          <span class="edu-year">${e.year}</span>
          <span class="edu-title">${e.title}</span>
          <span class="edu-inst">${e.institution}</span>
          <p class="edu-desc">${e.desc}</p>
        </div>
      `).join('')}
    </div>

    <div class="section-title">Courses & Certifications</div>
    <div class="cols-2">
      ${courseGroups.map(renderCertGroup).join('')}
    </div>

    <div class="section-title">Work Experience</div>
    ${expItems}

    <div class="section-title">Personal Projects</div>
    <div class="cols-2">
      <div>${renderProjCol(projCol1)}</div>
      <div>${renderProjCol(projCol2)}</div>
    </div>

  </div>
</div>
</body>
</html>`;
}

// ── GENERATE PDF ──────────────────────────────────────────────────────────────

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage();
  await page.setContent(html(), { waitUntil: 'networkidle0' });

  console.log('Generating PDF...');
  await page.pdf({
    path: OUTPUT,
    format: 'A4',
    margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: false,
  });

  await browser.close();
  console.log(`✅ CV generated: ${OUTPUT}`);
})();
