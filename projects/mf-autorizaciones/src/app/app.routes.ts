import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'autorizaciones' },
  {
    path: 'autorizaciones',
    loadChildren: () =>
      import('./autorizaciones/autorizaciones.routes').then((m) => m.AUTORIZACIONES_ROUTES),
  },
  { path: '**', redirectTo: 'autorizaciones' },
];
