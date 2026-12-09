import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'app-aislada' },
  template: `
    <header class="encabezado">
      <span class="marca">Mi EPS · Autorizaciones</span>
    </header>
    <main id="contenido" tabindex="-1">
      <router-outlet />
    </main>
  `,
})
export class App {}
