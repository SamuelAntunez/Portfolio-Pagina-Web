export type FormacionTipo = 'estudio' | 'curso' | 'certificacion';

export const formacionLabels: Record<FormacionTipo, string> = {
  estudio: 'Estudio',
  curso: 'Curso',
  certificacion: 'Certificación',
};

export const formacionColors: Record<FormacionTipo, string> = {
  estudio: 'bg-sky-500/15 text-sky-600',
  curso: 'bg-emerald-500/15 text-emerald-600',
  certificacion: 'bg-amber-500/15 text-amber-600',
};

export interface FormacionEntry {
  title: string;
  institution: string;
  year: string;
  description: string;
  type: FormacionTipo;
  link?: string;
}

export const formacion: FormacionEntry[] = [
  {
    title: 'Inglés Básico a Avanzado',
    institution: 'Oxford International Center',
    year: '2017 — 2019',
    description:
      'Formación integral del idioma inglés desde nivel básico hasta avanzado, desarrollando habilidades de comunicación, lectura y escritura.',
    type: 'curso',
    link: '/certificado-ingles-samuel.png',
  },
  {
    title: 'Ingeniería de Sistemas',
    institution: 'UNEFA — Universidad Nacional Experimental de las Fuerzas Armadas',
    year: '2021 — 2026',
    description:
      'Formación universitaria enfocada en ingeniería de software, bases de datos, redes y metodologías ágiles.',
    type: 'estudio',
  },
  {
    title: 'Angular: De cero a experto',
    institution: 'Fernando Herrera — Udemy',
    year: '2026',
    description:
      'Curso completo de Angular: componentes, servicios, rutas, formularios reactivos, Signals, SSR y buenas prácticas. 33.5 horas.',
    type: 'curso',
    link: 'https://www.udemy.com/certificate/UC-ec45d833-c4ab-4bbb-8fd3-f63366c0e73b/',
  },
  {
    title: 'NodeJS: De cero a experto',
    institution: 'Fernando Herrera — Udemy',
    year: '2026',
    description:
      'Curso completo de Node.js: REST APIs, autenticación, WebSockets, despliegue y testing. 37.5 horas.',
    type: 'curso',
    link: 'https://www.udemy.com/certificate/UC-f3e6057c-8925-4898-9e7f-4100e0205262/',
  },
  {
    title: 'Nest: Desarrollo de Backend escalable con Node',
    institution: 'Fernando Herrera — Udemy',
    year: '2026',
    description:
      'Arquitectura modular con NestJS, TypeORM, autenticación JWT, validación y despliegue de APIs escalables. 24 horas.',
    type: 'curso',
    link: 'https://www.udemy.com/certificate/UC-d94fbf90-e0cf-4946-81f1-24a9ed9a1ea5/',
  },
  {
    title: 'JavaScript Moderno: Guía para dominar el lenguaje',
    institution: 'Fernando Herrera — Udemy',
    year: '2025',
    description:
      'Fundamentos y características avanzadas de JavaScript: ES6+, asincronía, closures, prototipos y patrones de diseño. 20.5 horas.',
    type: 'curso',
    link: 'https://www.udemy.com/certificate/UC-d07de123-c552-4066-8397-1a31c80b4075/',
  },
  {
    title: 'Curso de C# .NET',
    institution: 'Héctor de León Guevara - Metal Code',
    year: '2026',
    description: 'Fundamentos y Caracteristicas avanzadas de C#. 7 horas.',
    type: 'curso',
    link: 'https://courses.metalcode.io/certificates/no043q7zps'
  },
      {
    title: 'Curso de Fundamentos de .NET',
    institution: 'Héctor de León Guevara - Metal Code',
    year: '2026',
    description: 'Fundamentos y Caracteristicas de .NET, Clean Architecture y buenas practicas. 5 horas.',
    type: 'curso',
    link: 'https://courses.metalcode.io/certificates/oh5cdasffy'
  },
  {
    title: 'Curso de Programación Backend en .NET',
    institution: 'Héctor de León Guevara - Metal Code',
    year: '2026',
    description: 'Creación de endpoints con ASP.NET Core, uso de Controllers, Minimal APIs, middlewares personalizados y validación de datos. 6.5 horas.',
    type: 'curso',
    link: 'https://courses.metalcode.io/certificates/kggpmuroqy'
  },

];
