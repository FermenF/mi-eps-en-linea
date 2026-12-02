import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs/operators';
import { SesionModel } from '../../core/model/sesion.model';
import { formatearFechaHora } from '../../core/util/fechas';
import { UiPasos } from '../../ui/pasos';
import { CitasController } from '../controller/citas.controller';
import { PASOS, Paso } from '../model/cita';
import { CitasModel } from '../model/citas.model';

@Component({
  selector: 'app-agendar',
  imports: [RouterOutlet, UiPasos],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flujo__cabecera">
      <button type="button" class="btn btn--texto" (click)="controlador.volver(paso())">
        <span aria-hidden="true">‹</span> Atrás
      </button>
      <button type="button" class="btn btn--texto" (click)="controlador.abandonarAgendamiento()">
        Cancelar
      </button>
    </div>

    <ui-pasos [actual]="numero()" [total]="total" />

    @if (resumen().length) {
      <p class="resumen">
        <span class="solo-lectores">Ya elegiste: </span>{{ resumen().join(' · ') }} · para
        {{ sesion.personaActiva().nombre }}
      </p>
    }

    <router-outlet />
  `,
})
export class AgendarView {
  protected readonly controlador = inject(CitasController);
  protected readonly sesion = inject(SesionModel);
  private readonly modelo = inject(CitasModel);
  private readonly router = inject(Router);
  private readonly ruta = inject(ActivatedRoute);

  protected readonly total = PASOS.length;

  protected readonly paso = toSignal(
    this.router.events.pipe(
      filter((evento) => evento instanceof NavigationEnd),
      startWith(null),
      map(() => (this.ruta.snapshot.firstChild?.data['paso'] ?? PASOS[0]) as Paso),
    ),
    { initialValue: PASOS[0] as Paso },
  );
  protected readonly numero = computed(() => PASOS.indexOf(this.paso()) + 1);

  protected readonly resumen = computed(() => {
    const horario = this.modelo.horario();
    return [
      this.modelo.especialidad()?.nombre,
      this.modelo.sede()?.nombre,
      horario ? formatearFechaHora(horario.inicio) : undefined,
    ].filter((texto): texto is string => !!texto);
  });
}
