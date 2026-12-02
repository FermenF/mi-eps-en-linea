import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { SesionModel } from '../../core/model/sesion.model';
import { Cita, PASOS, Paso, puedeCancelarse } from '../model/cita';
import { CitasDatos } from '../model/citas.datos';
import { CitasModel } from '../model/citas.model';
import { CitasRepository } from '../model/citas.repository';

@Injectable()
export class CitasController {
  private readonly modelo = inject(CitasModel);
  private readonly datos = inject(CitasDatos);
  private readonly repositorio = inject(CitasRepository);
  private readonly sesion = inject(SesionModel);
  private readonly router = inject(Router);

  iniciarAgendamiento(): void {
    this.modelo.reiniciar();
    if (this.datos.especialidades.status() === 'error') this.datos.especialidades.reload();
    this.router.navigate(['/citas/agendar', PASOS[0]]);
  }

  elegirEspecialidad(id: string): void {
    const especialidad = this.buscar(this.datos.especialidades, id);
    if (especialidad) this.modelo.elegirEspecialidad(especialidad);
  }

  elegirSede(id: string): void {
    const sede = this.buscar(this.datos.sedes, id);
    if (sede) this.modelo.elegirSede(sede);
  }

  elegirHorario(id: string): void {
    const horario = this.buscar(this.datos.horarios, id);
    if (horario) this.modelo.elegirHorario(horario);
  }

  continuar(desde: Paso): void {
    const siguiente = PASOS[PASOS.indexOf(desde) + 1];
    if (siguiente && this.modelo.puedeEntrar(siguiente)) {
      this.router.navigate(['/citas/agendar', siguiente]);
    }
  }

  volver(desde: Paso): void {
    const indice = PASOS.indexOf(desde);
    if (indice === 0) this.abandonarAgendamiento();
    else this.router.navigate(['/citas/agendar', PASOS[indice - 1]]);
  }

  abandonarAgendamiento(): void {
    this.modelo.reiniciar();
    this.router.navigate(['/citas']);
  }

  async confirmar(): Promise<void> {
    const borrador = this.modelo.borradorCompleto();
    if (!borrador || this.modelo.envio() === 'enviando') return;

    this.modelo.iniciarEnvio();
    try {
      const cita = await firstValueFrom(
        this.repositorio.crear({
          personaId: this.sesion.personaActiva().id,
          horarioId: borrador.horario.id,
        }),
      );
      this.modelo.reiniciar();
      this.datos.citas.reload();
      await this.router.navigate(['/citas'], { queryParams: { confirmada: cita.id } });
    } catch {
      this.modelo.fallarEnvio(
        'No pudimos confirmar la cita. Tus datos siguen aquí: revisa la conexión e inténtalo de nuevo.',
      );
    }
  }

  async cancelarCita(cita: Cita): Promise<void> {
    if (!puedeCancelarse(cita) || this.modelo.cancelandoId()) return;

    this.modelo.iniciarCancelacion(cita.id);
    try {
      await firstValueFrom(this.repositorio.cancelar(cita.id));
      this.modelo.terminarCancelacion();
      this.datos.citas.reload();
      await this.router.navigate(['/citas']);
    } catch {
      this.modelo.terminarCancelacion('No pudimos cancelar la cita. Inténtalo de nuevo.');
    }
  }

  recargar(recurso: 'citas' | 'especialidades' | 'sedes' | 'horarios'): void {
    this.datos[recurso].reload();
  }

  private buscar<T extends { id: string }>(
    recurso: { hasValue(): boolean; value(): T[] | undefined },
    id: string,
  ): T | undefined {
    return recurso.hasValue() ? recurso.value()?.find((item) => item.id === id) : undefined;
  }
}
