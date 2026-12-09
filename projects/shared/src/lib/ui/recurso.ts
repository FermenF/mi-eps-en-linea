import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Resource } from '@angular/core';

export type EstadoRecurso = 'cargando' | 'error' | 'vacio' | 'listo';

export function estadoDe(recurso: Resource<unknown[] | undefined>): EstadoRecurso {
  if (recurso.status() === 'error') return 'error';
  if (!recurso.hasValue()) return 'cargando';
  return (recurso.value() ?? []).length === 0 ? 'vacio' : 'listo';
}

@Component({
  selector: 'ui-recurso',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (estado()) {
      @case ('cargando') {
        <div class="esqueleto" role="status">
          <span class="solo-lectores">Cargando…</span>
          <div></div>
          <div></div>
          <div></div>
        </div>
      }
      @case ('error') {
        <div class="aviso aviso--error" role="alert">
          <p><span aria-hidden="true">⚠</span> {{ mensajeError() }}</p>
          <button type="button" class="btn btn--contorno" (click)="reintentar.emit()">
            Reintentar
          </button>
        </div>
      }
      @case ('vacio') {
        <p class="aviso">{{ mensajeVacio() }}</p>
      }
      @default {
        <ng-content />
      }
    }
  `,
})
export class UiRecurso {
  readonly estado = input.required<EstadoRecurso>();
  readonly mensajeVacio = input('No hay información para mostrar.');
  readonly mensajeError = input('No pudimos cargar la información. Revisa tu conexión.');
  readonly reintentar = output<void>();
}
