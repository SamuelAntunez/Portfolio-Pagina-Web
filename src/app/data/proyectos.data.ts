import type { StackCategory } from './stack.data';

export type ProyectoTipo = 'personal' | 'curso' | 'trabajo';

export type ProyectoCategoria = StackCategory | 'movil' | 'web' | 'fullstack' | 'api' | 'cli' | 'ia';

export const tipoLabels: Record<ProyectoTipo, string> = {
    curso: 'Curso',
    personal: 'Personal',
    trabajo: 'Trabajo',
};

export const tipoClasses: Record<ProyectoTipo, string> = {
    curso: 'bg-secondary/15 text-secondary',
    personal: 'bg-success/15 dark:text-success text-emerald-700',
    trabajo: 'bg-primary/15 text-primary',
};

export const categoriaLabels: Record<ProyectoCategoria, string> = {
    language: 'Lenguaje',
    frontend: 'Frontend',
    backend: 'Backend',
    database: 'Base de Datos',
    infra: 'Infraestructura',
    movil: 'Móvil',
    web: 'Web',
    fullstack: 'Full Stack',
    api: 'API',
    cli: 'CLI',
    ia: 'IA',
};

export const categoriaColors: Record<ProyectoCategoria, string> = {
    language: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
    frontend: 'bg-sky-500/15 text-sky-700 dark:text-sky-400',
    backend: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
    database: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-400',
    infra: 'bg-slate-500/15 text-slate-700 dark:text-slate-400',
    movil: 'bg-teal-500/15 text-teal-700 dark:text-teal-400',
    web: 'bg-blue-500/15 text-blue-700 dark:text-blue-400',
    fullstack: 'bg-violet-500/15 text-violet-700 dark:text-violet-400',
    api: 'bg-orange-500/15 text-orange-700 dark:text-orange-400',
    cli: 'bg-zinc-500/15 text-zinc-700 dark:text-zinc-400',
    ia: 'bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-400',
};

export interface Proyectos {
    title: string;
    description: string;
    highlights: string[];
    tipo: ProyectoTipo;
    categoria: ProyectoCategoria[];
    tags: string[];
    image?: string;
    link?: string;
    demo?: string;
    featured?: boolean;
    privado?: boolean;
}

export const proyectos: Proyectos[] = [
    {
        title: 'Sistema Integral de Nómina (SIN) — UNEFA',
        description:
            'Sistema web full-stack para reemplazar el cálculo manual de nómina (Excel) de la UNEFA por un proceso automatizado y auditable. Desarrollado como proyecto de pasantías en 12 semanas.',
        highlights: [
            'Motor de nómina configurable con fórmulas dinámicas evaluadas con mathjs, sin necesidad de tocar código para nuevas asignaciones o deducciones',
            'Clean Architecture en 4 capas (Presentation, Application, Domain, Infrastructure) con inyección de dependencias',
            'Auditoría completa: cada operación queda registrada con usuario, IP y timestamp',
        ],
        tipo: 'trabajo',
        categoria: ['fullstack', 'web'],
        tags: ['Angular', 'Signals', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'JWT', 'Docker', 'Clean Architecture', 'Clean Code', 'TypeScript'],
        featured: true,
        privado: true,
    },
    {
        title: 'Arcade Vault',
        description:
            'Plataforma de arcade retro-neón para jugar minijuegos y competir por la mayor puntuación, construida con Next.js siguiendo Spec-Driven Design (specs + skills de Claude Code).',
        highlights: [
            'Biblioteca de juegos con búsqueda y filtro por categoría, detalle por juego, reproductor mock y salón de la fama con podio y tabla de posiciones',
            'Desarrollado 100% mediante Spec-Driven Design: specs versionadas en /specs implementadas con Claude Code y los skills de fernando-skills',
            'Sesión y puntuaciones persistidas en localStorage, sin backend; Server/Client Components separados en Next.js App Router',
        ],
        tipo: 'curso',
        categoria: ['frontend', 'web', 'ia'],
        tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'App Router', 'Claude Code'],
        image: '/screenshots/arcade-vault.png',
        link: 'https://github.com/SamuelAntunez/Arcade-Vault-SDD-Claude',
        demo: 'https://arcade-vault-sdd-claude.vercel.app',
        featured: true,
    },
    {
        title: 'Artemas Shop - API REST de tienda de productos desarrollada con NestJS',
        description:
            'API REST de una tienda de productos, construida siguiendo el patrón modular de NestJS. Proyecto de curso enfocado en backend con autenticación y persistencia real.',
        highlights: [
            'Autenticación JWT con guards y roles',
            'Persistencia con TypeORM sobre PostgreSQL',
            'Documentación de endpoints con Swagger',
            'Contenedorización con Docker y Docker Compose'
        ],
        tipo: 'curso',
        categoria: ['backend', 'api'],
        tags: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'JWT', 'REST API', 'Docker', 'Swagger', 'Node.js', 'Express'],
        link: 'https://github.com/SamuelAntunez/nest-artemas-shop',
        featured: true,
    },
    {
        title: 'Artemas Shop - Frontend de tienda de productos con Angular y Signals',
        description:
            'Frontend de la tienda de productos, consumiendo la API de nest-artemas-shop. Proyecto de curso centrado en Angular con Signals para el manejo de estado. Adaptado para consumir la API REST de NestJS.',
        highlights: [
            'Manejo de estado reactivo con Signals, sin RxJS',
            'Carrito de compras y catálogo filtrable consumidos vía REST API',
            'Diseño responsive con Tailwind CSS y DaisyUI, adaptado a móviles y escritorio',
            'Integración con la API REST de NestJS para autenticación, productos y pedidos',
        ],
        tipo: 'curso',
        categoria: ['frontend', 'web'],
        tags: ['Angular', 'TypeScript', 'Signals'],
        image: '/screenshots/artemas-shop-frontend.png',
        link: 'https://github.com/SamuelAntunez/Artemas-shop',
        demo: 'https://artemas-shop.vercel.app/',
        featured: true,
    },
    {
        title: 'Aplicacion de mapas interactivos con Angular y MapLibre GL JS',
        description:
            'Aplicación de mapas interactivos con Angular y MapLibre GL JS, explorando integración de librerías externas con Signals.',
        highlights: ['Marcadores y capas interactivas sobre MapLibre GL JS'],
        tipo: 'curso',
        categoria: ['frontend', 'web'],
        tags: ['Angular', 'MapLibre GL JS'],
        image: '/screenshots/maplibre-gl.png',
        link: 'https://github.com/SamuelAntunez/Mapa-ng-maplibre-gl',
        demo: 'https://samuel-map-app.netlify.app/#/fullscreen',
        featured: true,
    },
    {
        title: 'Página de búsqueda de países con Angular y REST Countries API',
        description:
            'SPA que consume la API pública REST Countries, con búsquedas dinámicas por nombre, capital y región.',
        highlights: ['Búsqueda y filtrado en tiempo real contra una API pública'],
        tipo: 'curso',
        categoria: ['frontend', 'web'],
        tags: ['Angular', 'REST API'],
        link: 'https://github.com/SamuelAntunez/Country-SPA',
        demo: 'https://samuel-country-spa.netlify.app',
    },
    {
        title: 'Aplicación de Monitoreo NOC',
        description:
            'Sistema de monitoreo tipo NOC (Network Operations Center) que revisa el estado de servicios y notifica caídas por correo.',
        highlights: [
            'Registro de logs y alertas automáticas por correo con Nodemailer',
            'Soporte para múltiples motores de base de datos (PostgreSQL, MongoDB, MySQL, SQLite)',
        ],
        tipo: 'curso',
        categoria: ['backend', 'cli'],
        tags: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'REST API', 'Docker', 'Nodemailer'],
        link: 'https://github.com/SamuelAntunez/Aplicacion-de-Monitoreo-NOC',
    },
    {
        title: 'Proyecto de búsqueda de GIFs con Angular y Giphy API',
        description:
            'Buscador de GIFs con scroll infinito, consumiendo la API pública de Giphy.',
        highlights: ['Scroll infinito con carga incremental de resultados'],
        tipo: 'curso',
        categoria: ['frontend', 'web'],
        tags: ['Angular', 'Giphy API', 'Signals', 'Infinite Scroll', 'TypeScript'],
        image: '/screenshots/gifs-app.png',
        link: 'https://github.com/SamuelAntunez/Gifs-App',
        demo: 'https://samuel-gifs-app.netlify.app'
    },
    {
        title: 'API REST con Node.js, Express y PostgreSQL',
        description:
            'API REST base construida con Node.js y Express sobre PostgreSQL, primer proyecto de la serie de cursos de backend.',
        highlights: ['Servidor REST desde cero: rutas, controladores y conexión a PostgreSQL'],
        tipo: 'curso',
        categoria: ['backend', 'api'],
        tags: ['Node.js', 'Express', 'PostgreSQL', 'REST API', 'TypeScript'],
        link: 'https://github.com/SamuelAntunez/Node-Web-RestServer-PGSQL',
    },
];
