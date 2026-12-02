import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'ui-pasos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="pasos__texto">Paso {{ actual() }} de {{ total() }}</p>
    <div
      class="pasos__barra"
      role="progressbar"
      aria-valuemin="1"
      [attr.aria-valuemax]="total()"
      [attr.aria-valuenow]="actual()"
      [attr.aria-valuetext]="'Paso ' + actual() + ' de ' + total()"
    >
      @for (i of indices(); track i) {
        <span [class.hecho]="i <= actual()"></span>
      }
    </div>
  `,
})
export class UiPasos {
  readonly actual = input.required<number>();
  readonly total = input.required<number>();
  protected readonly indices = computed(() =>
    Array.from({ length: this.total() }, (_, i) => i + 1),
  );
}
