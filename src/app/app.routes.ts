import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Samuel Antunez | Desarrollador Full Stack Junior',
    loadComponent: () => import('./pages/home/home'),
  },
  {
    path: 'sobre-mi',
    title: 'Sobre mí | Samuel Antunez',
    loadComponent: () => import('./pages/about/about'),
  },
  {
    path: 'portafolio',
    title: 'Portafolio | Samuel Antunez',
    loadComponent: () => import('./pages/portfolio/portfolio'),
  },
  {
    path: 'experiencia',
    title: 'Experiencia | Samuel Antunez',
    loadComponent: () => import('./pages/experience/experience'),
  },
  {
    path: 'formacion',
    title: 'Formación | Samuel Antunez',
    loadComponent: () => import('./pages/formacion/formacion'),
  },
  {
    path: 'contacto',
    title: 'Contacto | Samuel Antunez',
    loadComponent: () => import('./pages/contact/contact'),
  },
];
