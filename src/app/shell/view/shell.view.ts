import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SesionModel } from '../../core/model/sesion.model';
import { ShellController } from '../controller/shell.controller';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="saltar" href="#contenido">Saltar al contenido</a>

    <header class="encabezado">
      <a routerLink="/" class="marca">Mi EPS en Línea</a>
      <label class="persona">
        <span>Trámites para</span>
        <select
          [value]="sesion.personaActiva().id"
          (change)="controlador.cambiarPersona($any($event.target).value)"
        >
          @for (persona of sesion.grupoFamiliar(); track persona.id) {
            <option [value]="persona.id" [selected]="persona.id === sesion.personaActiva().id">
              {{ persona.nombre }} ({{ persona.parentesco }})
            </option>
          }
        </select>
      </label>
    </header>

    <main id="contenido" tabindex="-1">
      <router-outlet />
    </main>

    <nav class="navegacion" aria-label="Principal">
      <a
        routerLink="/"
        routerLinkActive="activo"
        ariaCurrentWhenActive="page"
        [routerLinkActiveOptions]="{ exact: true }"
      >
        <span aria-hidden="true">⌂</span> Inicio
      </a>
      <a routerLink="/citas" routerLinkActive="activo" ariaCurrentWhenActive="page">
        <span aria-hidden="true">▦</span> Citas
      </a>
      <a routerLink="/autorizaciones" routerLinkActive="activo" ariaCurrentWhenActive="page">
        <span aria-hidden="true">☑</span> Autorizaciones
      </a>
    </nav>
  `,
})
export class ShellView {
  protected readonly sesion = inject(SesionModel);
  protected readonly controlador = inject(ShellController);
}
