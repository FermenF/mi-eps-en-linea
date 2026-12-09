import { bootstrapApplication } from '@angular/platform-browser';
import type { NativeFederationResult } from '@angular-architects/native-federation';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { registrarFederacion } from './app/federacion/remotos';

export async function iniciar(federacion: NativeFederationResult): Promise<void> {
  registrarFederacion(federacion);
  await bootstrapApplication(App, appConfig);
}
