import { httpResource } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { SesionModel } from '../../core/model/sesion.model';
import { Cita, Especialidad, Horario, Sede } from './cita';
import { CitasModel } from './citas.model';

@Injectable()
export class CitasDatos {
  private readonly sesion = inject(SesionModel);
  private readonly modelo = inject(CitasModel);

  readonly citas = httpResource<Cita[]>(
    () => `/api/citas?persona=${this.sesion.personaActiva().id}`,
  );

  readonly especialidades = httpResource<Especialidad[]>(() => '/api/especialidades');

  readonly sedes = httpResource<Sede[]>(() => {
    const especialidad = this.modelo.especialidad();
    return especialidad ? `/api/sedes?especialidad=${especialidad.id}` : undefined;
  });

  readonly horarios = httpResource<Horario[]>(() => {
    const especialidad = this.modelo.especialidad();
    const sede = this.modelo.sede();
    return especialidad && sede
      ? `/api/horarios?sede=${sede.id}&especialidad=${especialidad.id}`
      : undefined;
  });
}
