import { Routes } from '@angular/router';
import { cargarDominio } from './federacion/remotos';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Inicio',
    loadComponent: () => import('./view/inicio.view').then((m) => m.InicioView),
  },
  {
    path: 'citas',
    loadChildren: () => cargarDominio('mf-citas', 'CITAS_ROUTES', 'Citas'),
  },
  {
    path: 'autorizaciones',
    loadChildren: () =>
      cargarDominio('mf-autorizaciones', 'AUTORIZACIONES_ROUTES', 'Autorizaciones'),
  },
  { path: '**', redirectTo: '' },
];
