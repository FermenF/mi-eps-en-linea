import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Paso } from '../model/cita';
import { CitasModel } from '../model/citas.model';

export const pasoPermitido: CanActivateFn = (ruta) => {
  const modelo = inject(CitasModel);
  const paso = ruta.data['paso'] as Paso;
  return modelo.puedeEntrar(paso)
    ? true
    : inject(Router).createUrlTree(['/citas/agendar', modelo.pasoMaximo()]);
};
