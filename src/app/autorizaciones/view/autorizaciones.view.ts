import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { SesionModel } from '../../core/model/sesion.model';
import { formatearFecha } from '../../core/util/fechas';
import { UiRecurso, estadoDe } from '../../ui/recurso';
import { AutorizacionesController } from '../controller/autorizaciones.controller';
import { FILTROS, aFiltro, enBloques, filtrarPorEstado } from '../model/autorizacion';
import { AutorizacionesDatos } from '../model/autorizaciones.datos';

const ICONOS = { aprobada: '✓', pendiente: '◷', negada: '✕' } as const;
const ETIQUETAS = { aprobada: 'Aprobada', pendiente: 'En estudio', negada: 'Negada' } as const;

@Component({
  selector: 'app-autorizaciones',
  imports: [UiRecurso],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Autorizaciones</h1>
    <p class="secundario">Solicitudes de {{ sesion.personaActiva().nombre }}</p>

    <div class="filtros" role="group" aria-label="Filtrar por estado">
      @for (opcion of filtros; track opcion.valor) {
        <button
          type="button"
          class="chip"
          [class.chip--activo]="opcion.valor === filtro()"
          [attr.aria-pressed]="opcion.valor === filtro()"
          (click)="controlador.filtrar(opcion.valor)"
        >
          {{ opcion.etiqueta }}
        </button>
      }
    </div>

    <ui-recurso [estado]="estado()" (reintentar)="controlador.recargar()">
      @if (visibles().length === 0) {
        <p class="aviso">No hay autorizaciones con este estado.</p>
      }
      <ul class="lista">
        @for (a of visibles(); track a.id) {
          <li class="tarjeta">
            <p class="etiqueta etiqueta--{{ a.estado }}">
              <span aria-hidden="true">{{ iconos[a.estado] }}</span> {{ etiquetas[a.estado] }}
            </p>
            <h2>{{ a.servicio }}</h2>
            <p class="secundario">Prestador: {{ a.prestador }}</p>

            @if (a.numero; as numero) {
              <p class="numero">
                <span class="solo-lectores">Número de autorización: </span>{{ bloques(numero) }}
              </p>
              @if (a.vence) {
                <p class="secundario">Vigente hasta el {{ fecha(a.vence) }}</p>
              }
              <button
                type="button"
                class="btn btn--contorno"
                (click)="controlador.copiarNumero(a.id, numero)"
              >
                {{ controlador.copiada() === a.id ? 'Número copiado ✓' : 'Copiar número' }}
              </button>
            }
            @if (a.motivo) {
              <p class="nota">{{ a.motivo }}</p>
            }
          </li>
        }
      </ul>
    </ui-recurso>
  `,
})
export class AutorizacionesView {
  protected readonly controlador = inject(AutorizacionesController);
  protected readonly sesion = inject(SesionModel);
  private readonly datos = inject(AutorizacionesDatos);

  readonly estadoUrl = input<string | undefined>(undefined, { alias: 'estado' });

  protected readonly filtros = FILTROS;
  protected readonly iconos = ICONOS;
  protected readonly etiquetas = ETIQUETAS;
  protected readonly filtro = computed(() => aFiltro(this.estadoUrl()));
  protected readonly estado = computed(() => estadoDe(this.datos.autorizaciones));
  protected readonly visibles = computed(() =>
    filtrarPorEstado(
      this.datos.autorizaciones.hasValue() ? this.datos.autorizaciones.value() : [],
      this.filtro(),
    ),
  );

  protected bloques = enBloques;
  protected fecha = formatearFecha;
}
