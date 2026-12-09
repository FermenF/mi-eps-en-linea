import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dominio-no-disponible',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>{{ nombre() }} no está disponible</h1>
    <div class="aviso aviso--error" role="alert">
      <p>
        <span aria-hidden="true">⚠</span>
        Este servicio está en mantenimiento. Los demás trámites siguen funcionando.
      </p>
      <button type="button" class="btn btn--contorno" (click)="reintentar()">Reintentar</button>
    </div>
    <a routerLink="/" class="btn btn--texto">Volver al inicio</a>
  `,
})
export class DominioNoDisponibleView {
  readonly nombre = input('El servicio');

  protected reintentar(): void {
    location.reload();
  }
}
