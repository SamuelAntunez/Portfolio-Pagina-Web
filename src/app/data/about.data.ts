import { formacion, FormacionEntry } from "./formacion.data";
import { Stack, stackName } from "./stack.data";
import { proyectos } from "./proyectos.data";
import { TimelineEntry } from "../interfaces/timeline.interface";

export const avatarInitials = 'SA';

export const aboutBio = `Ingeniero de Sistemas - Desarrollador Full Stack junior, 
especializado en construir aplicaciones web escalables, utilizando principios de Clean Code y Clean Architecture.
Apasionado por la arquitectura de software, las buenas prácticas y el aprendizaje continuo.
Me motiva transformar ideas en soluciones digitales funcionales que generen impacto real.`;

export interface Stat {
  value: string;
  label: string;
  icon: string;
}

export const coursesQuantity = (formacion: FormacionEntry[]) => {
  const cursos = formacion.filter((entry) => entry.type === 'curso').length;
  const certificaciones = formacion.filter((entry) => entry.type === 'certificacion').length;
  return cursos + certificaciones;
}

export const stackQuantity = (stack: Stack[]) => {
  const principal = stack.filter((entry) => entry.level === 'Principal').length;
  const funcional = stack.filter((entry) => entry.level === 'Conocimiento funcional').length;
  return principal + funcional;
}

export const projectsQuantity = () => proyectos.length;

export const stats: Stat[] = [
  {
    value: '>1',
    label: 'Años de experiencia',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    value: `${projectsQuantity()}`,
    label: 'Proyectos completados',
    icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
  },
  {
    value: `${stackQuantity(stackName)}`,
    label: 'Tecnologías y Habilidades',
    icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  },
  {
    value: `${coursesQuantity(formacion)}`,
    label: 'Cursos y Certificaciones',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
];



export const timeline: TimelineEntry[] = [
  {
    year: '2017 — 2019',
    title: 'Inglés Básico a Avanzado (Instituto Oxford International Center)',
    description: 'Formación integral en Oxford International Center del idioma inglés desde nivel básico hasta avanzado, desarrollando habilidades de comunicación, lectura y escritura.',
  },
  {
    year: '2021 — 2026',
    title: 'Ingeniería de Sistemas (UNEFA — Universidad Nacional Experimental de las Fuerzas Armadas)',
    description: 'Formación universitaria en ingeniería de Sistemas, enfocada en Desarrollo de Software, Metodologías Agiles, Redes y Seguridad, Analisis de Sistema y habilidades blandas.',
  },
];

export interface PersonalInfoItem {
  label: string;
  value: string;
  icon: string;
}

export const personalInfo: PersonalInfoItem[] = [
  {
    label: 'Ubicación',
    value: 'Caracas, Venezuela',
    icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z',
  },
  {
    label: 'Idiomas',
    value: 'Español (nativo) / Inglés (técnico)',
    icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    label: 'Educación',
    value: 'Ingeniero de Sistemas',
    icon: 'M12 14l9-5-9-5-9 5 9 5zm0 7l-9-5 9-5 9 5-9 5zm0-7l9-5-9-5-9 5 9 5z',
  },
  {
    label: 'Intereses',
    value: 'Arquitectura limpia, Open Source, Inteligencia Artificial, Automatización, Desarrollo de Software ',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  },
];

export const ctaText = '¿Listo para trabajar juntos?';
export const ctaSubtext = 'Estoy abierto a nuevas oportunidades, colaboraciones y proyectos interesantes.';
export const ctaButtonLabel = 'Contáctame';
