import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SesionModel } from '@mi-eps/shared';

@Injectable({ providedIn: 'root' })
export class ShellController {
  private readonly sesion = inject(SesionModel);
  private readonly router = inject(Router);

  cambiarPersona(id: string): void {
    this.sesion.cambiarPersona(id);
  }

  abrirTramite(ruta: string): void {
    this.router.navigateByUrl(ruta);
  }
}
