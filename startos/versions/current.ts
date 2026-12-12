import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.17.0:2',
  releaseNotes: {
    en_US:
      'Fixes backup restore. Take a new backup after updating. Backups are smaller because they no longer include the search index. After a restore, search results may be incomplete until Linkwarden rebuilds the index.',
    es_ES:
      'Corrige un fallo al restaurar copias de seguridad. Crea una nueva copia después de actualizar. Las copias ocupan menos porque ya no incluyen el índice de búsqueda. Tras una restauración, los resultados pueden estar incompletos hasta que Linkwarden reconstruya el índice.',
    de_DE:
      'Behebt einen Fehler beim Wiederherstellen von Backups. Erstelle nach dem Update ein neues Backup. Backups sind kleiner, da sie den Suchindex nicht mehr enthalten. Nach einer Wiederherstellung können die Suchergebnisse unvollständig sein, bis Linkwarden den Index neu aufgebaut hat.',
    pl_PL:
      'Naprawia błąd przywracania kopii zapasowych. Po aktualizacji wykonaj nową kopię. Kopie są mniejsze, ponieważ nie zawierają już indeksu wyszukiwania. Po przywróceniu wyniki wyszukiwania mogą być niepełne, dopóki Linkwarden nie odbuduje indeksu.',
    fr_FR:
      'Corrige un échec de restauration des sauvegardes. Effectuez une nouvelle sauvegarde après la mise à jour. Les sauvegardes sont plus légères, car elles ne contiennent plus l’index de recherche. Après une restauration, les résultats peuvent être incomplets jusqu’à ce que Linkwarden ait reconstruit l’index.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
