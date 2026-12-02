import { Injectable, computed, signal } from '@angular/core';

export interface Persona {
  id: string;
  nombre: string;
  parentesco: 'Titular' | 'Hijo' | 'Madre';
}

@Injectable({ providedIn: 'root' })
export class SesionModel {
  private readonly _grupoFamiliar = signal<Persona[]>([
    { id: 'p1', nombre: 'Ana', parentesco: 'Titular' },
    { id: 'p2', nombre: 'Mateo', parentesco: 'Hijo' },
    { id: 'p3', nombre: 'Rosa', parentesco: 'Madre' },
  ]);
  private readonly _personaActivaId = signal('p1');

  readonly grupoFamiliar = this._grupoFamiliar.asReadonly();
  readonly personaActiva = computed(
    () => this._grupoFamiliar().find((p) => p.id === this._personaActivaId())!,
  );

  cambiarPersona(id: string): boolean {
    if (!this._grupoFamiliar().some((p) => p.id === id)) return false;
    this._personaActivaId.set(id);
    return true;
  }
}
