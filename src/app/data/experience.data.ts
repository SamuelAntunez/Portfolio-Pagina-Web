import { TimelineEntry } from '../interfaces/timeline.interface';

export const experience: TimelineEntry[] = [
  {
    year: 'Nov 2025 — Actualidad',
    title: 'Desarrollador Web',
    institution: 'Administradora Beraca, C.A.',
    description:
      'Plataforma web inmobiliaria corporativa con Angular 17, PostgREST y PostgreSQL para la gestión y publicación de inmuebles, servicios jurídicos y captación de leads. Catálogo de propiedades con mapas interactivos, formulario de contacto con envío real de correos, y autenticación JWT con RBAC.',
    responsibilities: [
      'Desarrollo frontend con Angular 17, Tailwind CSS, Angular Material y Clean Architecture con repository pattern',
      'Implementación del catálogo de inmuebles con mapas interactivos (Leaflet), filtros, galería y vista de detalle',
      'Desarrollo del formulario de contacto con Clean Architecture y envío real de correos a través de API REST con worker Node.js + Resend',
      'Integración con backend PostgREST para operaciones CRUD de propiedades, leads y autenticación',
      'Implementación de mapas de contacto con control de zoom por scroll y funcionalidad "cómo llegar"',
      'Corrección de visibilidad y redireccionamiento de redes sociales en el sitio',
      'Configuración de cabeceras de seguridad HTTP, Docker para desarrollo multiplataforma y CI',
    ],
    achievements: [
      'Implementación del formulario de contacto funcional con Clean Architecture, incluyendo tabla contact_messages, RPC personalizada y worker de correos automatizado con Resend',
      'Integración de mapas interactivos con Leaflet en el catálogo de inmuebles y en la sección de contacto, con zoom controlado y enlace a Google Maps',
      'Migración del módulo de inmuebles a Clean Architecture con repositorio intercambiable (HTTP / mock) y casos de uso desacoplados',
      'Corrección de accesibilidad (a11y) en enlaces de WhatsApp, marcadores del mapa y botones de retry en estados de error',
    ],
    techStack: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS', 'Angular Material', 'Vex Theme', 'Leaflet', 'PostgreSQL', 'PostgREST', 'Node.js', 'Resend', 'Docker', 'Git'],
  },
  {
    year: 'Abr 2026 — Jul 2026',
    title: 'Sistema Integral de Nómina (SIN)',
    institution: 'Proyecto de Pasantías — UNEFA',
    description:
      'Sistema web full-stack para la gestión automatizada de nóminas y administración del personal de la UNEFA. Backend con Node.js, Express y TypeScript bajo Clean Architecture (4 capas: Presentation, Application, Domain, Infrastructure) con PostgreSQL y Prisma ORM. Frontend con Angular 21 + Signals y Tailwind CSS. Motor de nómina configurable con conceptos fijos y fórmulas dinámicas evaluadas con mathjs. Autenticación JWT con 4 roles. Auditoría completa con trazabilidad de cada operación.',
    responsibilities: [
      'Diseño y modelado de base de datos relacional (14 tablas, 17 relaciones FK) con Prisma ORM y PostgreSQL',
      'Implementación del backend con Clean Architecture separando en capas Presentation, Application, Domain e Infrastructure con inyección de dependencias',
      'Desarrollo del módulo de Recursos Humanos: CRUD de coordinaciones, unidades, cargos, conceptos salariales y empleados con historial de cargos y carga familiar',
      'Construcción del motor de nómina configurable con conceptos fijos y fórmulas dinámicas (mathjs), con previsualización antes de procesar',
      'Implementación de autenticación JWT con 4 roles (SUPER_ADMIN, ADMIN, OPERADOR, USER) y rate limiting en login',
      'Desarrollo del frontend con Angular 21 + Signals, Tailwind CSS y DaisyUI para una interfaz moderna y responsiva',
      'Integración del sistema de auditoría que registra cada operación CRUD con usuario, IP, user-agent y timestamp',
    ],
    achievements: [
      'Migración exitosa de procesos manuales en Excel a un sistema automatizado centralizado, eliminando errores humanos en el cálculo de nóminas',
      'Implementación de Clean Architecture que permitió cambiar aspectos de infraestructura sin afectar la lógica de negocio',
      'Sistema de trazabilidad completa: cada operación queda registrada con quién, cuándo y desde qué IP — requisito crítico para una institución pública',
      'Motor de nómina con fórmulas dinámicas (mathjs) superior a planillas de cálculo estáticas, permitiendo configurar asignaciones y deducciones sin modificar código',
      'Proyecto completado en 12 semanas siguiendo sprints quincenales, desde el análisis del dominio hasta la documentación y defensa',
    ],
    techStack: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'JWT', 'bcryptjs', 'mathjs', 'Docker', 'html-to-docx', 'Tailwind CSS', 'DaisyUI', 'REST APIs', 'Git'],
  },
  {
    year: 'Mar 2025 — Jun 2025',
    title: 'Desarrollador Web — WordPress',
    institution: 'Página institucional — Milicia Bolivariana Nacional',
    description:
      'Rediseño completo del sitio web institucional de la Milicia Bolivariana Nacional con WordPress y Elementor, incluyendo nueva imagen visual, levantamiento integral de información, y renovación de 7 módulos funcionales: inicio, institución, unidades, información, servicios, descargas y contacto.',
    responsibilities: [
      'Rediseño completo de la imagen institucional del sitio con WordPress y Elementor',
      'Maquetación personalizada y desarrollo de componentes a medida con código propio',
      'Renovación de los módulos de inicio, institución, unidades e información institucional',
      'Implementación del módulo de servicios y sistema de descargas',
      'Desarrollo del formulario de contacto y directorio de redes de la Milicia a nivel nacional',
      'Integración de las secciones de línea de mando y organigrama institucional',
      'Levantamiento y organización de toda la información para poblar cada sección del sitio',
    ],
    achievements: [
      'Rediseño completo de la presencia web institucional, modernizando la imagen y experiencia de usuario del sitio',
      'Centralización de información dispersa en un portal unificado con línea de mando, organigrama, directorio de redes a nivel nacional y sección de descargas',
      'Levantamiento integral de información institucional para renovar por completo los 7 módulos funcionales del sitio',
    ],
    techStack: ['WordPress', 'Elementor', 'PHP', 'HTML', 'CSS', 'JavaScript', 'jQuery', 'MySQL', 'Responsive Design'],
  },
];
