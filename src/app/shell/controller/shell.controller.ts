import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ApiSimuladaConfig } from '../../core/api/api-simulada.interceptor';
import { SesionModel } from '../../core/model/sesion.model';

@Injectable({ providedIn: 'root' })
export class ShellController {
  private readonly sesion = inject(SesionModel);
  private readonly api = inject(ApiSimuladaConfig);
  private readonly router = inject(Router);

  cambiarPersona(id: string): void {
    this.sesion.cambiarPersona(id);
  }

  abrirTramite(ruta: string): void {
    this.router.navigateByUrl(ruta);
  }

  simularFallaDeRed(activa: boolean): void {
    this.api.fallar.set(activa);
  }
}
