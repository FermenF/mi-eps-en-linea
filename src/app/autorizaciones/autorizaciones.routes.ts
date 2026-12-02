import { Routes } from '@angular/router';
import { AutorizacionesController } from './controller/autorizaciones.controller';
import { AutorizacionesDatos } from './model/autorizaciones.datos';

export const AUTORIZACIONES_ROUTES: Routes = [
  {
    path: '',
    title: 'Autorizaciones',
    providers: [AutorizacionesDatos, AutorizacionesController],
    loadComponent: () => import('./view/autorizaciones.view').then((m) => m.AutorizacionesView),
  },
];
