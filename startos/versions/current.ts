import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.17.0:2',
  releaseNotes: {
    en_US:
      'Backups no longer include the search index, which makes them smaller. After a restore, Linkwarden rebuilds the index from your saved links, so search results may be incomplete for a while.',
    es_ES:
      'Las copias de seguridad ya no incluyen el índice de búsqueda, por lo que ocupan menos. Tras una restauración, Linkwarden reconstruye el índice a partir de los enlaces guardados, así que los resultados de búsqueda pueden estar incompletos durante un tiempo.',
    de_DE:
      'Backups enthalten den Suchindex nicht mehr und werden dadurch kleiner. Nach einer Wiederherstellung baut Linkwarden den Index aus den gespeicherten Links neu auf, daher können Suchergebnisse eine Weile unvollständig sein.',
    pl_PL:
      'Kopie zapasowe nie zawierają już indeksu wyszukiwania, dzięki czemu są mniejsze. Po przywróceniu Linkwarden odbudowuje indeks z zapisanych linków, więc wyniki wyszukiwania mogą być przez pewien czas niepełne.',
    fr_FR:
      'Les sauvegardes n’incluent plus l’index de recherche, ce qui les rend plus légères. Après une restauration, Linkwarden reconstruit l’index à partir de vos liens enregistrés ; les résultats de recherche peuvent donc être incomplets pendant un moment.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
