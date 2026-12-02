import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { SesionModel } from '../../core/model/sesion.model';
import { formatearFechaHora } from '../../core/util/fechas';
import { UiBarraAccion } from '../../ui/barra-accion';
import { UiRecurso, estadoDe } from '../../ui/recurso';
import { CitasController } from '../controller/citas.controller';
import { Cita, puedeCancelarse } from '../model/cita';
import { CitasDatos } from '../model/citas.datos';
import { CitasModel } from '../model/citas.model';

@Component({
  selector: 'app-mis-citas',
  imports: [UiRecurso, UiBarraAccion],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Mis citas</h1>
    <p class="secundario">Citas programadas de {{ sesion.personaActiva().nombre }}</p>

    @if (confirmada()) {
      <p class="aviso aviso--exito" role="status">
        <span aria-hidden="true">✓</span> Cita confirmada. Te esperamos 15 minutos antes.
      </p>
    }
    @if (modelo.errorCancelacion(); as error) {
      <p class="aviso aviso--error" role="alert"><span aria-hidden="true">⚠</span> {{ error }}</p>
    }

    @if (actualizando()) {
      <p class="secundario" role="status">Actualizando tus citas…</p>
    }

    <ui-recurso
      [estado]="estado()"
      mensajeVacio="No tienes citas programadas."
      (reintentar)="controlador.recargar('citas')"
    >
      <ul class="lista">
        @for (cita of citas(); track cita.id) {
          <li class="tarjeta" [class.tarjeta--nueva]="cita.id === confirmada()">
            <h2>{{ cita.especialidad }}</h2>
            <p class="destacado">{{ fecha(cita.inicio) }}</p>
            <p>{{ cita.sede }} · {{ cita.direccion }}</p>
            <p class="secundario">{{ cita.profesional }}</p>

            @if (!cancelable(cita)) {
              <p class="nota">
                Faltan menos de 24 horas: para cancelar comunícate con la línea de atención.
              </p>
            } @else if (porConfirmar() === cita.id) {
              <div class="confirmacion" role="group" aria-label="Confirmar cancelación">
                <p>¿Cancelar esta cita?</p>
                <button
                  type="button"
                  class="btn btn--peligro"
                  [disabled]="modelo.cancelandoId() === cita.id"
                  (click)="controlador.cancelarCita(cita)"
                >
                  {{ modelo.cancelandoId() === cita.id ? 'Cancelando…' : 'Sí, cancelar' }}
                </button>
                <button type="button" class="btn btn--contorno" (click)="porConfirmar.set(null)">
                  No, conservar
                </button>
              </div>
            } @else {
              <button type="button" class="btn btn--texto" (click)="porConfirmar.set(cita.id)">
                Cancelar cita
              </button>
            }
          </li>
        }
      </ul>
    </ui-recurso>

    <ui-barra-accion etiqueta="Agendar cita" (accion)="controlador.iniciarAgendamiento()" />
  `,
})
export class MisCitasView {
  protected readonly controlador = inject(CitasController);
  protected readonly modelo = inject(CitasModel);
  protected readonly sesion = inject(SesionModel);
  private readonly datos = inject(CitasDatos);

  readonly confirmada = input<string>();

  protected readonly porConfirmar = signal<string | null>(null);

  protected readonly estado = computed(() => estadoDe(this.datos.citas));
  protected readonly actualizando = computed(() => this.datos.citas.status() === 'reloading');
  protected readonly citas = computed(() =>
    this.datos.citas.hasValue() ? this.datos.citas.value() : [],
  );

  protected fecha = formatearFechaHora;
  protected cancelable = (cita: Cita) => puedeCancelarse(cita);
}
