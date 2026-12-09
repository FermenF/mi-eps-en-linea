import { Routes } from '@angular/router';
import type { NativeFederationResult } from '@angular-architects/native-federation';
import { DominioNoDisponibleView } from './dominio-no-disponible.view';

let federacion: NativeFederationResult | null = null;

export function registrarFederacion(resultado: NativeFederationResult): void {
  federacion = resultado;
}

export async function cargarDominio(
  remoto: string,
  exportacion: string,
  nombre: string,
): Promise<Routes> {
  try {
    if (!federacion) throw new Error('La federación no se inicializó.');
    const modulo = await federacion.loadRemoteModule<Record<string, Routes>>(remoto, './routes');
    const rutas = modulo[exportacion];
    if (!rutas) throw new Error(`${remoto} no expone ${exportacion}.`);
    return rutas;
  } catch (error) {
    console.error(`No se pudo cargar el microfrontend ${remoto}`, error);
    return [
      {
        path: '**',
        title: `${nombre} no disponible`,
        component: DominioNoDisponibleView,
        data: { nombre },
      },
    ];
  }
}
