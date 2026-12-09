import {
  withNativeFederation,
  fromPackageJson,
  mappingsFromWorkspace,
} from '@angular-architects/native-federation/config';

export default withNativeFederation({
  name: 'mf-autorizaciones',

  exposes: {
    './routes': './projects/mf-autorizaciones/src/app/autorizaciones/autorizaciones.routes.ts',
  },

  shared: fromPackageJson().patch(['@angular/*'], { includeSecondaries: { keepAll: true } }),

  sharedMappings: mappingsFromWorkspace({ singleton: true }).only(['@mi-eps/shared']),

  skip: ['rxjs/ajax', 'rxjs/fetch', 'rxjs/testing', 'rxjs/webSocket'],

  features: {
    denseChunking: true,
    denseExternals: true,
    strictImports: false,
  },
});
