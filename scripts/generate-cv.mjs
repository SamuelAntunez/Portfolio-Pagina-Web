import puppeteer from 'puppeteer';
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT = join(__dirname, '..', 'public', 'Samuel_Antunez_CV.pdf');

// ── DATA ──────────────────────────────────────────────────────────────────────

const personal = {
  name: 'Samuel J. Antunez L.',
  title: 'Ingeniero de Sistemas',
  subtitle: 'Desarrollador Full Stack',
  email: 'samueljoseantunez@gmail.com',
  phone: '+58 412-6049150',
  location: 'Caracas, Venezuela',
  linkedin: 'https://linkedin.com/in/samuel-antunez',
  github: 'https://github.com/SamuelAntunez',
  website: 'https://samuelantunez.vercel.app',
};

const summary = `Ingeniero de Sistemas con experiencia en desarrollo Full Stack, especializado en construir Single Page Applications escalables con Angular, Node.js y PostgreSQL bajo principios de Clean Architecture, principios SOLID y código limpio. Integro inteligencia artificial en los flujos de desarrollo —AI-driven development, AI Code Review, prompt engineering— para optimizar la productividad y la calidad del código. Apasionado por la arquitectura de software, las buenas prácticas, la automatización inteligente de procesos y el aprendizaje continuo. Portafolio: samuelantunez.vercel.app`;

const skillCategories = [
  { category: 'Lenguajes', items: ['JavaScript', 'TypeScript', 'HTML / CSS'] },
  { category: 'Frameworks y Librerías', items: ['Angular', 'React', 'Node.js', 'Express.js', 'NestJS', 'RxJS'] },
  { category: 'UI, Estilos y Visualización', items: ['Tailwind CSS', 'Bootstrap', 'Angular Material', 'MapLibre GL', 'Leaflet'] },
  { category: 'Bases de Datos', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma ORM', 'TypeORM'] },
  { category: 'Herramientas de Desarrollo', items: ['Visual Studio Code', 'Cursor', 'Postman', 'PgAdmin', 'Git', 'Swagger'] },
  { category: 'DevOps y Plataformas', items: ['Docker', 'GitHub', 'CI/CD', 'Linux', 'Windows'] },
  { category: 'IA y Automatización', items: ['GitHub Copilot', 'Claude', 'OpenAI API', 'AI Pair Programming', 'AI Code Review', 'Prompt Engineering', 'AI-driven Development'] },
  { category: 'Metodologías y Arquitectura', items: ['Clean Architecture', 'Principios SOLID', 'Repository Pattern', 'Patrones de Diseño', 'SCRUM'] },
];

const personalSkills = [
  'Profesional analítico y adaptable, con fuerte orientación al trabajo colaborativo',
  'Capacidad para resolver problemas técnicos complejos con creatividad y eficiencia',
  'Comunicación efectiva y gestión eficiente del tiempo',
  'Aprendizaje continuo y actualización constante en nuevas tecnologías',
  'Enfoque en código limpio, mantenible y buenas prácticas de desarrollo',
];

const languages = [
  { lang: 'Español', level: 'Nativo' },
  { lang: 'Inglés', level: 'B2 — Intermedio técnico. Lectura fluida de documentación técnica, escritura de código con nomenclatura en inglés, comunicación en entornos internacionales y comprensión de contenido técnico avanzado (documentación oficial, RFCs, stack overflow, technical blogging).' },
];

const experience = [
  {
    year: 'Ene 2026 — Actualidad',
    title: 'Desarrollador Web',
    institution: 'Administradora Beraca, C.A.',
    description: 'Plataforma web inmobiliaria corporativa para la gestión y publicación de inmuebles, servicios jurídicos y captación de leads. Catálogo de propiedades con mapas interactivos Leaflet, formulario de contacto con envío real de correos a través de API REST, y autenticación JWT con RBAC. Aplicación SPA responsive con Angular 17 y Clean Architecture.',
    highlights: [
      'Desarrollo frontend con Angular 17, Tailwind CSS, Angular Material y Clean Architecture con repository pattern y principios SOLID',
      'Catálogo de inmuebles con mapas interactivos (Leaflet), filtros dinámicos, galería de imágenes y vista de detalle',
      'Formulario de contacto con Clean Architecture y envío real de correos mediante worker Node.js + Resend (API REST)',
      'Integración con PostgREST para operaciones CRUD de propiedades, leads y autenticación JWT con RBAC',
      'Configuración de Docker para desarrollo multiplataforma y cabeceras de seguridad HTTP',
    ],
    achievements: [
      'Implementación de formulario de contacto funcional con Clean Architecture: tabla contact_messages en PostgreSQL, RPC personalizada y worker de correos automatizado con Resend',
      'Migración del módulo de inmuebles a Clean Architecture con repositorio intercambiable (HTTP / mock) y casos de uso desacoplados, mejorando la testabilidad y el mantenimiento del código',
      'Integración de mapas interactivos Leaflet con zoom controlado por scroll y enlace "cómo llegar" a Google Maps',
      'Corrección de accesibilidad (a11y) en enlaces de WhatsApp, marcadores del mapa y botones de retry en estados de error',
    ],
    tech: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS', 'Angular Material', 'Leaflet', 'PostgreSQL', 'PostgREST', 'Node.js', 'Resend', 'Docker'],
  },
  {
    year: 'Abr 2026 — Jul 2026',
    title: 'Sistema Integral de Nómina (SIN)',
    institution: 'Proyecto de Pasantías — UNEFA',
    description: 'Sistema full-stack para la gestión automatizada de nóminas institucionales. Backend RESTful con Node.js + Express + TypeScript bajo Clean Architecture (4 capas: Presentation, Application, Domain, Infrastructure) con PostgreSQL y Prisma ORM. Frontend SPA con Angular 21 + Signals. Motor de nómina configurable con fórmulas dinámicas (mathjs). Autenticación JWT con 4 roles y auditoría completa.',
    highlights: [
      'Diseño de base de datos relacional (14 tablas, 17 relaciones FK) con Prisma ORM y PostgreSQL',
      'Backend con Clean Architecture: capas Presentation, Application, Domain e Infrastructure con inyección de dependencias',
      'CRUD completo de RRHH: coordinaciones, unidades, cargos, conceptos salariales y empleados con historial de cargos y carga familiar',
      'Motor de nómina configurable con conceptos fijos y fórmulas dinámicas (mathjs) con previsualización antes de procesar',
      'Autenticación JWT con 4 roles (SUPER_ADMIN, ADMIN, OPERADOR, USER) y rate limiting en login',
      'Frontend SPA con Angular 21 + Signals, Tailwind CSS y DaisyUI',
      'Sistema de auditoría que registra cada operación CRUD con usuario, IP, user-agent y timestamp',
    ],
    achievements: [
      'Migración exitosa de procesos manuales en Excel a sistema automatizado, eliminando errores humanos en el cálculo de nóminas y reduciendo tiempos de procesamiento',
      'Clean Architecture que permitió cambiar aspectos de infraestructura sin afectar la lógica de negocio, mejorando la mantenibilidad del código',
      'Trazabilidad completa: cada operación registrada con quién, cuándo y desde qué IP — requisito crítico para una institución pública',
      'Motor de nómina con fórmulas dinámicas superior a planillas de cálculo estáticas, permitiendo configurar asignaciones y deducciones sin modificar código',
      'Proyecto completado en 12 semanas siguiendo sprints quincenales, desde el análisis del dominio hasta la documentación y defensa',
    ],
    tech: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'JWT', 'mathjs', 'Docker', 'Tailwind CSS', 'DaisyUI'],
  },
  {
    year: 'Mar 2025 — Jun 2025',
    title: 'Desarrollador Web — WordPress',
    institution: 'Página institucional — Milicia Bolivariana Nacional',
    description: 'Rediseño completo del sitio web institucional con WordPress y Elementor, incluyendo nueva imagen visual, levantamiento integral de información, y renovación de 7 módulos funcionales. Diseño responsive y optimización de la experiencia de usuario.',
    highlights: [
      'Rediseño completo de la imagen institucional con WordPress y Elementor',
      'Maquetación personalizada responsive y componentes a medida con código propio (HTML, CSS, JavaScript, jQuery)',
      'Renovación de 7 módulos: inicio, institución, unidades, información, servicios, descargas y contacto',
      'Implementación del módulo de servicios y sistema de descargas de documentos',
      'Desarrollo del formulario de contacto y directorio de redes institucionales a nivel nacional',
      'Integración de línea de mando y organigrama institucional',
    ],
    achievements: [
      'Modernización completa de la presencia web institucional, mejorando la experiencia de usuario y la imagen corporativa',
      'Centralización de información dispersa en un portal unificado con 7 módulos funcionales, directorio de redes a nivel nacional y sección de descargas',
      'Levantamiento integral de información institucional para renovar por completo el contenido de cada módulo',
    ],
    tech: ['WordPress', 'Elementor', 'PHP', 'HTML', 'CSS', 'JavaScript', 'jQuery', 'MySQL', 'Responsive Design'],
  },
];

const projects = [
  { title: 'Country SPA', desc: 'SPA en Angular que consume REST Countries API con búsquedas dinámicas por nombre, capital y región.', tech: 'Angular · RxJS · REST API', link: 'github.com/SamuelAntunez/Country-SPA' },
  { title: 'Gifs App', desc: 'Buscador de GIFs con Angular Signals, scroll infinito y persistencia en LocalStorage.', tech: 'Angular · Signals · Giphy API', link: 'github.com/SamuelAntunez/Gifs-App' },
  { title: 'Sistema de Monitoreo NOC', desc: 'Monitoreo de servicios de red con logs por severidad, alertas configurables y arquitectura en capas.', tech: 'Node.js · TypeScript · Clean Architecture', link: 'github.com/SamuelAntunez/Aplicacion-de-Monitoreo-NOC' },
  { title: 'Mapas Interactivos', desc: 'Visualización geoespacial con mapas vectoriales, marcadores dinámicos y renderizado optimizado.', tech: 'Angular · MapLibre GL · Signals', link: 'github.com/SamuelAntunez/Mapa-ng-maplibre-gl' },
  { title: 'nest-artemas-shop', desc: 'RESTful API en NestJS de tienda de productos con autenticación JWT, TypeORM y PostgreSQL.', tech: 'NestJS · TypeORM · PostgreSQL · Docker', link: 'github.com/SamuelAntunez/nest-artemas-shop' },
  { title: 'Artemas Shop (Frontend)', desc: 'Frontend de tienda de productos con Angular 22+ y Signals.', tech: 'Angular · TypeScript · Signals', link: 'github.com/SamuelAntunez/Artemas-shop' },
];

const education = [
  { title: 'Ingeniería de Sistemas', institution: 'UNEFA — Universidad Nacional Experimental de las Fuerzas Armadas', year: '2021 — 2026', desc: 'Formación universitaria enfocada en ingeniería de software, bases de datos, redes y metodologías ágiles.' },
  { title: 'Inglés Básico a Avanzado', institution: 'Oxford International Center', year: '2017 — 2019', desc: 'Formación integral del idioma inglés desde nivel básico hasta avanzado.' },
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
          <span class="achievements-label">Logros clave:</span>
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
      <a href="${personal.website}" target="_blank">Portafolio</a>
    </div>
  </div>
  <div class="content">

    <div class="section-title">Perfil Profesional</div>
    <p class="summary">${summary}</p>

    <div class="section-title">Habilidades y Capacidades</div>
    ${renderSkills()}
    <div class="sub-section-title">Habilidades Personales</div>
    ${renderPersonalSkills()}

    <div class="section-title">Idiomas</div>
    <div class="lang-items">
      ${languages.map(l => `
        <div class="lang-item">
          <span class="lang-name">${l.lang}:</span>
          <span class="lang-level">${l.level}</span>
        </div>
      `).join('')}
    </div>

    <div class="section-title">Educación</div>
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

    <div class="section-title">Cursos y Certificaciones</div>
    <div class="cols-2">
      ${courseGroups.map(renderCertGroup).join('')}
    </div>

    <div class="section-title">Experiencia Laboral</div>
    ${expItems}

    <div class="section-title">Proyectos Personales</div>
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
  console.log(`✅ CV generado: ${OUTPUT}`);
})();
