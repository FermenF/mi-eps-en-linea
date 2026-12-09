import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'citas' },
  {
    path: 'citas',
    loadChildren: () => import('./citas/citas.routes').then((m) => m.CITAS_ROUTES),
  },
  { path: '**', redirectTo: 'citas' },
];
