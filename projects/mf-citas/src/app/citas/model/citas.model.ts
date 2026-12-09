import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { Especialidad, Horario, PASOS, Paso, Sede } from './cita';

export interface EstadoCitas {
  especialidad: Especialidad | null;
  sede: Sede | null;
  horario: Horario | null;
  envio: 'inactivo' | 'enviando' | 'error';
  errorEnvio: string | null;
  cancelandoId: string | null;
  errorCancelacion: string | null;
}

const estadoInicial: EstadoCitas = {
  especialidad: null,
  sede: null,
  horario: null,
  envio: 'inactivo',
  errorEnvio: null,
  cancelandoId: null,
  errorCancelacion: null,
};

export const CitasModel = signalStore(
  withState(estadoInicial),
  withComputed(({ especialidad, sede, horario }) => {
    const indicePasoMaximo = computed(() => {
      if (!especialidad()) return 0;
      if (!sede()) return 1;
      if (!horario()) return 2;
      return 3;
    });
    return {
      indicePasoMaximo,
      pasoMaximo: computed<Paso>(() => PASOS[indicePasoMaximo()]),
      borradorCompleto: computed(() => {
        const e = especialidad();
        const s = sede();
        const h = horario();
        return e && s && h ? { especialidad: e, sede: s, horario: h } : null;
      }),
    };
  }),
  withMethods((store) => ({
    elegirEspecialidad(especialidad: Especialidad): void {
      if (store.especialidad()?.id === especialidad.id) return;
      patchState(store, { especialidad, sede: null, horario: null });
    },
    elegirSede(sede: Sede): void {
      if (!store.especialidad() || store.sede()?.id === sede.id) return;
      patchState(store, { sede, horario: null });
    },
    elegirHorario(horario: Horario): void {
      if (!store.sede()) return;
      patchState(store, { horario });
    },
    puedeEntrar(paso: Paso): boolean {
      return PASOS.indexOf(paso) <= store.indicePasoMaximo();
    },
    iniciarEnvio(): void {
      patchState(store, { envio: 'enviando', errorEnvio: null });
    },
    fallarEnvio(mensaje: string): void {
      patchState(store, { envio: 'error', errorEnvio: mensaje });
    },
    iniciarCancelacion(id: string): void {
      patchState(store, { cancelandoId: id, errorCancelacion: null });
    },
    terminarCancelacion(error: string | null = null): void {
      patchState(store, { cancelandoId: null, errorCancelacion: error });
    },
    reiniciar(): void {
      patchState(store, estadoInicial);
    },
  })),
);

export type CitasModel = InstanceType<typeof CitasModel>;
