import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { EnvironmentProviders, Provider, makeEnvironmentProviders } from '@angular/core';
import { TitleStrategy } from '@angular/router';
import { apiSimuladaInterceptor } from './api/api-simulada.interceptor';
import { TituloEps } from './util/titulo';

export function provideInfraestructuraEps(): EnvironmentProviders {
  const providers: (Provider | EnvironmentProviders)[] = [
    provideHttpClient(withInterceptors([apiSimuladaInterceptor])),
    { provide: TitleStrategy, useClass: TituloEps },
  ];
  return makeEnvironmentProviders(providers);
}
