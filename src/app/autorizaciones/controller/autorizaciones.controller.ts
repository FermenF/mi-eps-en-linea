import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FiltroAutorizacion } from '../model/autorizacion';
import { AutorizacionesDatos } from '../model/autorizaciones.datos';

@Injectable()
export class AutorizacionesController {
  private readonly datos = inject(AutorizacionesDatos);
  private readonly router = inject(Router);

  readonly copiada = signal<string | null>(null);

  filtrar(filtro: FiltroAutorizacion): void {
    this.router.navigate(['/autorizaciones'], {
      queryParams: { estado: filtro === 'todas' ? null : filtro },
    });
  }

  async copiarNumero(id: string, numero: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(numero);
      this.copiada.set(id);
    } catch {
      this.copiada.set(null);
    }
  }

  recargar(): void {
    this.datos.autorizaciones.reload();
  }
}
