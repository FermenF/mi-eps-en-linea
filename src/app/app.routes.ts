import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Inicio',
    loadComponent: () => import('./shell/view/inicio.view').then((m) => m.InicioView),
  },
  {
    path: 'citas',
    loadChildren: () => import('./citas/citas.routes').then((m) => m.CITAS_ROUTES),
  },
  {
    path: 'autorizaciones',
    loadChildren: () =>
      import('./autorizaciones/autorizaciones.routes').then((m) => m.AUTORIZACIONES_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
