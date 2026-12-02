import { httpResource } from '@angular/common/http';
import { Injectable, computed, inject } from '@angular/core';
import { SesionModel } from '../../core/model/sesion.model';

export interface ResumenCita {
  id: string;
  especialidad: string;
  sede: string;
  inicio: string;
}

@Injectable()
export class InicioDatos {
  private readonly sesion = inject(SesionModel);

  readonly citas = httpResource<ResumenCita[]>(
    () => `/api/citas?persona=${this.sesion.personaActiva().id}`,
  );

  readonly proximaCita = computed(() =>
    this.citas.hasValue() ? (this.citas.value()?.[0] ?? null) : null,
  );
}
