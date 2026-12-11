import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.17.0:1',
  releaseNotes: {
    en_US:
      'Fixes a hang that could prevent Linkwarden from starting or stopping and could block updates and server restarts.',
    es_ES:
      'Corrige un fallo que podía impedir que Linkwarden se iniciara o se detuviera y bloquear las actualizaciones y los reinicios del servidor.',
    de_DE:
      'Behebt einen Hänger, der das Starten oder Stoppen von Linkwarden sowie Updates und Serverneustarts blockieren konnte.',
    pl_PL:
      'Usunięto problem z zawieszaniem się Linkwarden przy uruchamianiu lub zatrzymywaniu. Mogło to blokować aktualizacje i ponowne uruchomienie serwera.',
    fr_FR:
      'Corrige un blocage qui pouvait empêcher le démarrage ou l’arrêt de Linkwarden, ainsi que les mises à jour et les redémarrages du serveur.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
