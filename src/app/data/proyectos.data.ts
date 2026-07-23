import type { StackCategory } from './stack.data';

export type ProyectoTipo = 'personal' | 'curso' | 'trabajo';

export type ProyectoCategoria = StackCategory | 'movil' | 'web' | 'fullstack' | 'api' | 'cli';

export const tipoLabels: Record<ProyectoTipo, string> = {
    curso: 'Curso',
    personal: 'Personal',
    trabajo: 'Trabajo',
};

export const tipoClasses: Record<ProyectoTipo, string> = {
    curso: 'bg-sky-500/15 text-sky-600',
    personal: 'bg-emerald-500/15 text-emerald-600',
    trabajo: 'bg-amber-500/15 text-amber-600',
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
};

export const categoriaColors: Record<ProyectoCategoria, string> = {
    language: 'bg-amber-500/15 text-amber-600',
    frontend: 'bg-sky-500/15 text-sky-600',
    backend: 'bg-emerald-500/15 text-emerald-600',
    database: 'bg-cyan-500/15 text-cyan-600',
    infra: 'bg-slate-500/15 text-slate-600',
    movil: 'bg-purple-500/15 text-purple-600',
    web: 'bg-blue-500/15 text-blue-600',
    fullstack: 'bg-rose-500/15 text-rose-600',
    api: 'bg-orange-500/15 text-orange-600',
    cli: 'bg-teal-500/15 text-teal-600',
};

export interface Proyectos {
    title: string;
    description: string;
    tipo: ProyectoTipo;
    categoria: ProyectoCategoria[];
    tags: string[];
    image?: string;
    link?: string;
}

export const proyectos: Proyectos[] = [
    {
        title: 'Sistema de Nomina propietario de la UNEFA',
        description: 'Sistema de Nomina desarrollado en Angular 22+ con Signals y NestJS, con autenticación JWT y PostgreSQL.',
        tipo: 'trabajo',
        categoria: ['fullstack', 'web'],
        tags: ['Angular', 'NestJS', 'TypeScript', 'PostgreSQL', 'JWT', 'REST API', 'Docker', 'Swagger'],
    },

    {
        title: 'nest-artemas-shop',
        description: 'RESTFul API en NestJS de una tienda de productos, con autenticación JWT, TypeORM y PostgreSQL.',
        tipo: 'curso',
        categoria: ['backend', 'api'],
        tags: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'JWT', 'REST API', 'Docker', 'Swagger', 'Node.js', 'Express',],
        link: 'https://github.com/SamuelAntunez/nest-artemas-shop',
    },
    {
        title: 'artemas-shop',
        description: 'Frontend de una Tienda de productos con Angular 22+ con signals',
        tipo: 'curso',
        categoria: ['frontend', 'web'],
        tags: ['Angular', 'TypeScript', 'Signals'],
        link: 'https://github.com/SamuelAntunez/Artemas-shop',
    },
    {
        title: 'mapa-ng-maplibre-gl',
        description: 'Aplicación de mapas con Angular + MapLibre GL JS, marcadores interactivos y Signals.',
        tipo: 'curso',
        categoria: ['frontend', 'web'],
        tags: ['Angular', 'MapLibre GL JS'],
        link: 'https://github.com/SamuelAntunez/Mapa-ng-maplibre-gl',
    },
    {
        title: 'Country-SPA',
        description: 'SPA en Angular que consume la API REST Countries con búsquedas dinámicas por nombre, capital y región.',
        tipo: 'curso',
        categoria: ['frontend', 'web'],
        tags: ['Angular', 'REST API'],
        link: 'https://github.com/SamuelAntunez/Country-SPA',
    },
    {
        title: 'aplicacion-de-Monitoreo-NOC',
        description: 'Sistema de monitoreo NOC en Node.js/TypeScript con logs, alertas por correo y múltiples bases de datos.',
        tipo: 'curso',
        categoria: ['backend', 'cli'],
        tags: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'REST API', 'Docker', 'Nodemailer'],
        link: 'https://github.com/SamuelAntunez/Aplicacion-de-Monitoreo-NOC',
    },
    {
        title: 'Gifs-App',
        description: 'Buscador de GIFs con Angular, Signals, scroll infinito y consumo de la API de Giphy.',
        tipo: 'curso',
        categoria: ['frontend', 'web'],
        tags: ['Angular', 'Giphy API','Signals', 'Infinite Scroll', 'TypeScript'],
        link: 'https://github.com/SamuelAntunez/Gifs-App',
    },
    {
        title: 'Node-Web-RestServer-PGSQL',
        description: 'RESTFul API en Node.js con Express y PostgreSQL.',
        tipo: 'curso',
        categoria: ['backend', 'api'],
        tags: ['Node.js', 'Express', 'PostgreSQL', 'REST API', 'TypeScript'],
        link: 'https://github.com/SamuelAntunez/Node-Web-RestServer-PGSQL',
    },
];
