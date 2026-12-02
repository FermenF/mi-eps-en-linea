import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ApiSimuladaConfig } from '../../core/api/api-simulada.interceptor';
import { SesionModel } from '../../core/model/sesion.model';
import { formatearFechaHora } from '../../core/util/fechas';
import { ShellController } from '../controller/shell.controller';
import { InicioDatos } from '../model/inicio.datos';

interface Tramite {
  nombre: string;
  ruta: string | null;
}

@Component({
  selector: 'app-inicio',
  providers: [InicioDatos],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Hola, {{ sesion.personaActiva().nombre }}</h1>

    <section class="tarjeta" aria-labelledby="titulo-proxima">
      <h2 id="titulo-proxima">Próxima cita</h2>
      @if (datos.citas.status() === 'error') {
        <p class="nota" role="alert">No pudimos consultar tus citas.</p>
        <button type="button" class="btn btn--contorno" (click)="datos.citas.reload()">
          Reintentar
        </button>
      } @else if (!datos.citas.hasValue()) {
        <p class="secundario" role="status">Consultando…</p>
      } @else if (datos.proximaCita(); as cita) {
        <p class="destacado">{{ cita.especialidad }}</p>
        <p>{{ fecha(cita.inicio) }} · {{ cita.sede }}</p>
        <button type="button" class="btn btn--contorno" (click)="controlador.abrirTramite('/citas')">
          Ver mis citas
        </button>
      } @else {
        <p>No tienes citas programadas.</p>
        <button
          type="button"
          class="btn btn--contorno"
          (click)="controlador.abrirTramite('/citas/agendar')"
        >
          Agendar una cita
        </button>
      }
    </section>

    <section aria-labelledby="titulo-tramites">
      <h2 id="titulo-tramites">Trámites frecuentes</h2>
      <ul class="tramites">
        @for (tramite of tramites; track tramite.nombre) {
          <li>
            @if (tramite.ruta; as ruta) {
              <button type="button" class="tramite" (click)="controlador.abrirTramite(ruta)">
                {{ tramite.nombre }}
              </button>
            } @else {
              <button type="button" class="tramite" disabled>
                {{ tramite.nombre }}
                <small>Próximamente</small>
              </button>
            }
          </li>
        }
      </ul>
    </section>

    <section class="demo" aria-labelledby="titulo-demo">
      <h2 id="titulo-demo">Opciones de demostración</h2>
      <label class="interruptor">
        <input
          type="checkbox"
          [checked]="api.fallar()"
          (change)="controlador.simularFallaDeRed($any($event.target).checked)"
        />
        <span>Simular falla de red</span>
      </label>
      <p class="secundario">
        Los datos son ficticios y viven en memoria: se reinician al recargar la página.
      </p>
    </section>
  `,
})
export class InicioView {
  protected readonly sesion = inject(SesionModel);
  protected readonly controlador = inject(ShellController);
  protected readonly datos = inject(InicioDatos);
  protected readonly api = inject(ApiSimuladaConfig);
  protected fecha = formatearFechaHora;

  protected readonly tramites: Tramite[] = [
    { nombre: 'Citas', ruta: '/citas' },
    { nombre: 'Autorizaciones', ruta: '/autorizaciones' },
    { nombre: 'Medicamentos', ruta: null },
    { nombre: 'Certificados', ruta: null },
    { nombre: 'Incapacidades', ruta: null },
  ];
}
