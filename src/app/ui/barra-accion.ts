import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'ui-barra-accion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="barra-accion">
      <button
        type="button"
        class="btn btn--primario btn--ancho"
        [disabled]="deshabilitado()"
        (click)="accion.emit()"
      >
        {{ etiqueta() }}
      </button>
    </div>
  `,
})
export class UiBarraAccion {
  readonly etiqueta = input.required<string>();
  readonly deshabilitado = input(false);
  readonly accion = output<void>();
}
