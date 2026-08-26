import puppeteer from 'puppeteer';
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT = join(__dirname, '..', 'public', 'Samuel_Antunez_CV_1page.pdf');

const personal = {
  name: 'Samuel J. Antunez L.',
  title: 'Ingeniero de Sistemas · Full Stack',
  email: 'samueljoseantunez@gmail.com',
  phone: '+58 412-6049150',
  location: 'Caracas, Venezuela',
  linkedin: 'https://linkedin.com/in/samuel-antunez',
  github: 'https://github.com/SamuelAntunez',
  website: 'https://portafolio-samuel-antunez.vercel.app',
};

const summary = `Ingeniero de Sistemas especializado en construir Single Page Applications escalables con Angular, Node.js y PostgreSQL bajo Clean Architecture y principios SOLID. Integro IA en flujos de desarrollo (AI-driven development, AI Code Review, prompt engineering) para optimizar productividad y calidad del código.`;

const skillCategories = [
  { category: 'Lenguajes', items: ['JavaScript', 'TypeScript', 'HTML / CSS'] },
  { category: 'Frameworks y Librerías', items: ['Angular', 'React', 'Node.js', 'Express.js', 'NestJS', 'RxJS'] },
  { category: 'UI, Estilos y Visualización', items: ['Tailwind CSS', 'Bootstrap', 'Angular Material', 'MapLibre GL', 'Leaflet'] },
  { category: 'Bases de Datos', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma ORM', 'TypeORM'] },
  { category: 'Herramientas', items: ['VS Code', 'Cursor', 'Postman', 'PgAdmin', 'Git', 'Swagger'] },
  { category: 'DevOps y Plataformas', items: ['Docker', 'GitHub', 'CI/CD', 'Linux', 'Windows'] },
  { category: 'IA y Automatización', items: ['GitHub Copilot', 'Claude', 'OpenAI API', 'AI Pair Programming', 'AI Code Review', 'Prompt Engineering'] },
  { category: 'Metodologías y Arquitectura', items: ['Clean Architecture', 'Principios SOLID', 'Repository Pattern', 'Patrones de Diseño', 'SCRUM'] },
];

const personalSkills = [
  'Analítico y adaptable, orientado al trabajo colaborativo',
  'Resolución de problemas complejos con creatividad y eficiencia',
  'Comunicación efectiva y gestión eficiente del tiempo',
  'Aprendizaje continuo y actualización constante',
  'Enfoque en código limpio, mantenible y buenas prácticas',
];

const languages = [
  { lang: 'Español', level: 'Nativo' },
  { lang: 'Inglés', level: 'B2 — Lectura fluida de documentación técnica, escritura de código en inglés, comunicación en entornos internacionales.' },
];

const experience = [
  {
    year: 'Ene 2026 — Actualidad',
    title: 'Desarrollador Web',
    institution: 'Administradora Beraca, C.A.',
    description: 'Plataforma web inmobiliaria corporativa SPA con Angular 17, Leaflet, PostgREST y autenticación JWT con RBAC.',
    highlights: [
      'Frontend con Angular 17, Tailwind CSS, Clean Architecture y repository pattern con principios SOLID',
      'Catálogo de inmuebles con mapas interactivos Leaflet, filtros dinámicos, galería y vista de detalle',
      'Formulario de contacto con Clean Architecture y envío de correos vía worker Node.js + Resend',
    ],
    tech: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS', 'Angular Material', 'Leaflet', 'PostgreSQL', 'PostgREST', 'Node.js', 'Resend', 'Docker'],
  },
  {
    year: 'Abr 2026 — Jul 2026',
    title: 'Sistema Integral de Nómina (SIN)',
    institution: 'Proyecto de Pasantías — UNEFA',
    description: 'Sistema full-stack para nóminas institucionales. Backend RESTful con Node.js + Express + Clean Architecture (4 capas), PostgreSQL + Prisma. Frontend SPA con Angular 21 + Signals. JWT con 4 roles.',
    highlights: [
      'Base de datos relacional (14 tablas, 17 relaciones FK) con Prisma ORM y PostgreSQL',
      'Backend con Clean Architecture: Presentation, Application, Domain, Infrastructure con inyección de dependencias',
      'Motor de nómina configurable con fórmulas dinámicas (mathjs) y previsualización',
    ],
    tech: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'JWT', 'mathjs', 'Docker', 'Tailwind CSS', 'DaisyUI'],
  },
  {
    year: 'Mar 2025 — Jun 2025',
    title: 'Desarrollador Web — WordPress',
    institution: 'Milicia Bolivariana Nacional',
    description: 'Rediseño completo del sitio institucional con WordPress y Elementor. 7 módulos funcionales renovados.',
    highlights: [
      'Rediseño de imagen institucional con WordPress, Elementor y maquetación responsive personalizada',
      'Renovación de 7 módulos: inicio, institución, unidades, servicios, descargas y contacto',
      'Formulario de contacto y directorio de redes institucionales a nivel nacional',
    ],
    tech: ['WordPress', 'Elementor', 'PHP', 'HTML', 'CSS', 'JavaScript', 'jQuery', 'MySQL', 'Responsive Design'],
  },
];

const projects = [
  { title: 'Country SPA', link: 'github.com/SamuelAntunez/Country-SPA', tech: 'Angular · RxJS' },
  { title: 'Gifs App', link: 'github.com/SamuelAntunez/Gifs-App', tech: 'Angular · Signals' },
  { title: 'NOC Monitoring', link: 'github.com/SamuelAntunez/Aplicacion-de-Monitoreo-NOC', tech: 'Node.js · TypeScript' },
  { title: 'Interactive Maps', link: 'github.com/SamuelAntunez/Mapa-ng-maplibre-gl', tech: 'Angular · MapLibre' },
  { title: 'nest-artemas-shop', link: 'github.com/SamuelAntunez/nest-artemas-shop', tech: 'NestJS · TypeORM' },
  { title: 'Artemas Shop', link: 'github.com/SamuelAntunez/Artemas-shop', tech: 'Angular · TypeScript' },
];

const education = [
  { title: 'Ingeniería de Sistemas', institution: 'UNEFA', year: '2021 — 2026' },
  { title: 'Inglés Básico a Avanzado', institution: 'Oxford International Center', year: '2017 — 2019' },
];

const courseGroups = [
  {
    platform: 'Udemy',
    author: 'Fernando Herrera',
    courses: [
      { title: 'Angular: De cero a experto', hours: '33.5 h', year: '2026' },
      { title: 'NodeJS: De cero a experto', hours: '37.5 h', year: '2026' },
      { title: 'Nest: Backend escalable con Node', hours: '24 h', year: '2026' },
      { title: 'JavaScript Moderno', hours: '20.5 h', year: '2025' },
    ],
  },
  {
    platform: 'Metal Code',
    author: 'Héctor de León Guevara',
    courses: [
      { title: 'Curso de C# .NET', hours: '7 h', year: '2026' },
      { title: 'Curso de Fundamentos de .NET', hours: '5 h', year: '2026' },
      { title: 'Curso de Programación Backend en .NET', hours: '6.5 h', year: '2026' },
    ],
  },
];

function html() {
  const expItems = experience.map(e => `
    <div class="exp-item">
      <div class="exp-hdr">
        <span class="exp-year">${e.year}</span>
        <div class="exp-tg">
          <span class="exp-title">${e.title}</span>
          <span class="exp-inst">${e.institution}</span>
        </div>
      </div>
      <p class="exp-desc">${e.description}</p>
      <ul class="exp-list">
        ${e.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
      <div class="exp-tech">
        ${e.tech.map(t => `<span class="t-badge">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');

  const skillHtml = skillCategories.map(s => `
    <div class="sg">
      <span class="sc">${s.category}</span>
      <span class="si">${s.items.join(', ')}</span>
    </div>
  `).join('');

  const pskillsHtml = personalSkills.map(s => `<li>${s}</li>`).join('');

  const langHtml = languages.map(l => `
    <div class="li"><span class="ln">${l.lang}:</span> <span class="ll">${l.level}</span></div>
  `).join('');

  const eduHtml = education.map(e => `
    <div class="ei"><span class="ey">${e.year}</span> <span class="et">${e.title}</span> <span class="eins">${e.institution}</span></div>
  `).join('');

  const certHtml = courseGroups.map(g => `
    <div class="cgroup">
      <div class="cg-hdr">${g.platform} · ${g.author}</div>
      ${g.courses.map(c => `<div class="cg-item">${c.title} <span class="ch">— ${c.year} · ${c.hours}</span></div>`).join('')}
    </div>
  `).join('');

  const projHtml = projects.map(p => `
    <div class="pi"><span class="pn">${p.title}</span> <span class="ptech">${p.tech}</span> <a href="https://${p.link}" class="pl">GitHub</a></div>
  `).join('');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Samuel Antunez - CV</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: 'Segoe UI', -apple-system, sans-serif;
    font-size: 9pt;
    line-height: 1.4;
    color: #1e293b;
    width: 210mm;
    height: 297mm;
    padding: 0;
    display: flex;
    flex-direction: column;
  }
  .header {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%);
    color: #fff;
    padding: 22px 20px 16px;
    text-align: center;
  }
  .header h1 { font-size: 22pt; font-weight: 800; letter-spacing: 0.5px; }
  .header .sub { font-size: 12pt; color: #94a3b8; }
  .header .cr {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 4px 18px;
    margin-top: 8px;
    font-size: 9pt;
    color: #cbd5e1;
  }
  .header .cr a { color: #cbd5e1; text-decoration: underline; text-underline-offset: 1px; }
  .main { display: flex; flex: 1; }
  .left {
    width: 80mm;
    background: #f8fafc;
    padding: 12px 10px;
    border-right: 1px solid #e2e8f0;
  }
  .right {
    flex: 1;
    padding: 12px 14px;
  }
  .st {
    font-size: 10pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #1e3a5f;
    border-bottom: 1.5px solid #1e3a5f;
    padding-bottom: 2px;
    margin-bottom: 6px;
    margin-top: 10px;
  }
  .st:first-child { margin-top: 0; }
  .sg { margin-bottom: 5px; break-inside: avoid; }
  .sc { font-weight: 700; font-size: 8.5pt; color: #1e293b; display: block; }
  .si { font-size: 8.5pt; color: #475569; line-height: 1.4; }
  .ln { font-weight: 600; font-size: 8.5pt; }
  .ll { font-size: 8.5pt; color: #475569; }
  .ei { margin-bottom: 4px; font-size: 8.5pt; break-inside: avoid; }
  .ey { font-weight: 600; color: #1e3a5f; }
  .et { font-weight: 600; }
  .eins { color: #64748b; }
  .cgroup { margin-bottom: 6px; break-inside: avoid; }
  .cg-hdr { font-size: 8pt; font-weight: 700; color: #1e3a5f; margin-bottom: 1px; }
  .cg-item { font-size: 8.5pt; padding-left: 8px; line-height: 1.35; }
  .ch { color: #64748b; }
  .exp-item { margin-bottom: 10px; break-inside: avoid; }
  .exp-hdr { display: flex; gap: 5px; margin-bottom: 2px; }
  .exp-year { font-size: 8pt; font-weight: 600; color: #1e3a5f; white-space: nowrap; min-width: 78px; }
  .exp-tg { flex: 1; }
  .exp-title { font-size: 9.5pt; font-weight: 700; display: block; }
  .exp-inst { font-size: 8pt; color: #64748b; }
  .exp-desc { font-size: 8.5pt; color: #475569; margin-bottom: 3px; line-height: 1.4; }
  .exp-list { list-style: none; padding: 0; margin: 2px 0; }
  .exp-list li {
    font-size: 8pt;
    color: #334155;
    padding-left: 11px;
    position: relative;
    line-height: 1.4;
    margin-bottom: 1px;
  }
  .exp-list li::before { content: "▸"; position: absolute; left: 0; color: #1e3a5f; }
  .exp-tech { display: flex; flex-wrap: wrap; gap: 2px; margin-top: 2px; }
  .t-badge {
    font-size: 7.5pt;
    background: #e2e8f0;
    color: #334155;
    padding: 1px 5px;
    border-radius: 2px;
    font-weight: 500;
  }
  .soft-skills { list-style: none; padding: 0; margin: 0; }
  .soft-skills li {
    font-size: 8.5pt;
    color: #334155;
    padding-left: 11px;
    position: relative;
    line-height: 1.4;
    margin-bottom: 1px;
    break-inside: avoid;
  }
  .soft-skills li::before { content: "▸"; position: absolute; left: 0; color: #1e3a5f; }
  .pi { margin-bottom: 3px; font-size: 8.5pt; display: flex; gap: 4px; flex-wrap: wrap; break-inside: avoid; }
  .pn { font-weight: 600; }
  .ptech { color: #64748b; }
  .pl { color: #2563eb; font-size: 8pt; }
  .summary { font-size: 9pt; line-height: 1.4; color: #334155; margin-bottom: 5px; text-align: justify; }
  @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
</style>
</head>
<body>
<div class="header">
  <h1>${personal.name}</h1>
  <div class="sub">${personal.title}</div>
  <div class="cr">
    <span>${personal.location}</span>
    <span>${personal.email}</span>
    <span>${personal.phone}</span>
    <a href="${personal.linkedin}">LinkedIn</a>
    <a href="${personal.github}">GitHub</a>
    <a href="${personal.website}">Portafolio</a>
  </div>
</div>
<div class="main">
  <div class="left">
    <div class="st">Habilidades</div>
    ${skillHtml}

    <div class="st">Idiomas</div>
    ${langHtml}

    <div class="st">Educación</div>
    ${eduHtml}

    <div class="st">Cursos</div>
    ${certHtml}

    <div class="st">Habilidades Personales</div>
    <ul class="soft-skills">${pskillsHtml}</ul>
  </div>
  <div class="right">
    <div class="st">Perfil Profesional</div>
    <p class="summary">${summary}</p>

    <div class="st">Experiencia</div>
    ${expItems}

    <div class="st">Proyectos</div>
    ${projHtml}
  </div>
</div>
</body>
</html>`;
}

(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setContent(html(), { waitUntil: 'networkidle0' });
  await page.pdf({
    path: OUTPUT,
    format: 'A4',
    margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
    printBackground: true,
  });
  await browser.close();
  console.log('✅ CV 1 página generado:', OUTPUT);
})();
