import { Routes } from '@angular/router';

export const PUBLIC_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Mbaapohara · Tu experiencia vale',
    data: { encabezado: 'inicio' },
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'empresas',
    title: 'Empresas · Mbaapohara',
    loadComponent: () =>
      import('./companies-directory/companies-directory').then((m) => m.CompaniesDirectory),
  },
  {
    path: 'empresas/:id',
    title: 'Empresa · Mbaapohara',
    loadComponent: () => import('./company-profile/company-profile').then((m) => m.CompanyProfile),
  },
  {
    path: 'panel',
    title: 'Indicadores · Mbaapohara',
    loadComponent: () => import('./panel/panel').then((m) => m.Panel),
  },
  {
    path: 'ingresar',
    title: 'Ingresar · Mbaapohara',
    data: { encabezado: 'ninguno' },
    loadComponent: () => import('./auth/sign-in/sign-in').then((m) => m.SignIn),
  },
  {
    path: 'derechos',
    title: 'Conocé tus derechos · Mbaapohara',
    loadComponent: () => import('./rights/rights').then((m) => m.Rights),
  },
  {
    path: 'como-moderamos',
    title: 'Cómo moderamos · Mbaapohara',
    loadComponent: () => import('./legal/how-we-moderate').then((m) => m.HowWeModerate),
  },
  {
    path: 'privacidad',
    title: 'Privacidad · Mbaapohara',
    loadComponent: () => import('./legal/privacy').then((m) => m.Privacy),
  },
  {
    path: 'terminos',
    title: 'Términos de uso · Mbaapohara',
    loadComponent: () => import('./legal/terms').then((m) => m.Terms),
  },
  {
    path: 'responsabilidad',
    title: 'Responsabilidad por las reseñas · Mbaapohara',
    loadComponent: () => import('./legal/responsibility').then((m) => m.Responsibility),
  },
  {
    path: 'solicitud-revision',
    title: 'Solicitud de una empresa · Mbaapohara',
    loadComponent: () => import('./company-request/company-request').then((m) => m.CompanyRequestPage),
  },
  {
    path: 'registro',
    title: 'Crear cuenta · Mbaapohara',
    data: { encabezado: 'ninguno' },
    loadComponent: () => import('./auth/sign-up/sign-up').then((m) => m.SignUp),
  },
];
