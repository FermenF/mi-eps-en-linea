import { httpResource } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { SesionModel } from '@mi-eps/shared';
import { Autorizacion } from './autorizacion';

@Injectable()
export class AutorizacionesDatos {
  private readonly sesion = inject(SesionModel);

  readonly autorizaciones = httpResource<Autorizacion[]>(
    () => `/api/autorizaciones?persona=${this.sesion.personaActiva().id}`,
  );
}
