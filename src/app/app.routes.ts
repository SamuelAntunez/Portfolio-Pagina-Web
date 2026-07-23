import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home'),
  },
  {
    path: 'sobre-mi',
    loadComponent: () => import('./pages/about/about'),
  },
  {
    path: 'portafolio',
    loadComponent: () => import('./pages/portfolio/portfolio'),
  },
  {
    path: 'experiencia',
    loadComponent: () => import('./pages/experience/experience'),
  },
  {
    path: 'formacion',
    loadComponent: () => import('./pages/formacion/formacion'),
  },
  {
    path: 'contacto',
    loadComponent: () => import('./pages/contact/contact'),
  },
];
