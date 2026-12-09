import { initFederation } from '@angular-architects/native-federation';

initFederation('federation.manifest.json', {
  hostRemoteEntry: { url: './remoteEntry.json' },
})
  .then(async (federacion) => {
    const { iniciar } = await import('./bootstrap');
    await iniciar(federacion);
  })
  .catch((err) => console.error(err));
