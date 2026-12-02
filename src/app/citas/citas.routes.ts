import { Routes } from '@angular/router';
import { CitasController } from './controller/citas.controller';
import { pasoPermitido } from './controller/paso.guard';
import { CitasDatos } from './model/citas.datos';
import { CitasModel } from './model/citas.model';
import { CitasRepository } from './model/citas.repository';

export const CITAS_ROUTES: Routes = [
  {
    path: '',
    providers: [CitasModel, CitasDatos, CitasRepository, CitasController],
    children: [
      {
        path: '',
        title: 'Mis citas',
        loadComponent: () => import('./view/mis-citas.view').then((m) => m.MisCitasView),
      },
      {
        path: 'agendar',
        loadComponent: () => import('./view/agendar.view').then((m) => m.AgendarView),
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'especialidad' },
          {
            path: 'especialidad',
            title: 'Agendar cita: especialidad',
            data: { paso: 'especialidad' },
            canActivate: [pasoPermitido],
            loadComponent: () =>
              import('./view/paso-especialidad.view').then((m) => m.PasoEspecialidadView),
          },
          {
            path: 'sede',
            title: 'Agendar cita: sede',
            data: { paso: 'sede' },
            canActivate: [pasoPermitido],
            loadComponent: () => import('./view/paso-sede.view').then((m) => m.PasoSedeView),
          },
          {
            path: 'horario',
            title: 'Agendar cita: horario',
            data: { paso: 'horario' },
            canActivate: [pasoPermitido],
            loadComponent: () => import('./view/paso-horario.view').then((m) => m.PasoHorarioView),
          },
          {
            path: 'confirmar',
            title: 'Agendar cita: confirmar',
            data: { paso: 'confirmar' },
            canActivate: [pasoPermitido],
            loadComponent: () =>
              import('./view/paso-confirmar.view').then((m) => m.PasoConfirmarView),
          },
        ],
      },
    ],
  },
];
