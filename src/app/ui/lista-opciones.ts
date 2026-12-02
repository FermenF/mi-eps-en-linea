import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export interface Opcion {
  id: string;
  titulo: string;
  detalle?: string;
}

@Component({
  selector: 'ui-lista-opciones',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fieldset class="opciones">
      <legend class="solo-lectores">{{ leyenda() }}</legend>
      @for (opcion of opciones(); track opcion.id) {
        <label class="opcion" [class.opcion--activa]="opcion.id === seleccion()">
          <input
            type="radio"
            [name]="nombre()"
            [value]="opcion.id"
            [checked]="opcion.id === seleccion()"
            (change)="elegir.emit(opcion.id)"
          />
          <span class="opcion__texto">
            <span class="opcion__titulo">{{ opcion.titulo }}</span>
            @if (opcion.detalle) {
              <span class="opcion__detalle">{{ opcion.detalle }}</span>
            }
          </span>
        </label>
      }
    </fieldset>
  `,
})
export class UiListaOpciones {
  readonly opciones = input.required<Opcion[]>();
  readonly seleccion = input<string | null>(null);
  readonly nombre = input.required<string>();
  readonly leyenda = input.required<string>();
  readonly elegir = output<string>();
}
