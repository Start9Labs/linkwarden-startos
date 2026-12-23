import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.18.0:0',
  releaseNotes: {
    en_US: `Updated Linkwarden to 2.18.0.

- Search ranks the best matches first and supports exact phrases, AND, OR, grouping and excluded words.
- Cookie banners and ads are hidden before a page is archived. Each user can turn this off in Linkwarden’s preferences.
- Upload File accepts self-contained HTML pages.
- Links without a preview show a tinted placeholder.
- Sign-in attempts are limited for each client address.

[Full release notes](https://github.com/linkwarden/linkwarden/releases/tag/v2.18.0)`,
    es_ES: `Actualiza Linkwarden a 2.18.0.

- La búsqueda muestra primero los mejores resultados y admite frases exactas, AND, OR, agrupaciones y palabras excluidas.
- Los avisos de cookies y los anuncios se ocultan antes de archivar una página. Cada usuario puede desactivarlo en las preferencias de Linkwarden.
- La subida de archivos acepta páginas HTML autónomas.
- Los enlaces sin vista previa muestran una imagen de relleno con color.
- Los intentos de inicio de sesión están limitados por dirección de cliente.

[Notas completas de la versión](https://github.com/linkwarden/linkwarden/releases/tag/v2.18.0)`,
    de_DE: `Aktualisiert Linkwarden auf 2.18.0.

- Die Suche zeigt die besten Treffer zuerst und unterstützt exakte Phrasen, AND, OR, Gruppierungen und ausgeschlossene Wörter.
- Cookie-Banner und Werbung werden vor dem Archivieren einer Seite ausgeblendet. Jeder Benutzer kann das in den Linkwarden-Einstellungen abschalten.
- Beim Hochladen von Dateien werden eigenständige HTML-Seiten akzeptiert.
- Links ohne Vorschau zeigen einen farbigen Platzhalter.
- Anmeldeversuche sind pro Client-Adresse begrenzt.

[Vollständige Versionshinweise](https://github.com/linkwarden/linkwarden/releases/tag/v2.18.0)`,
    pl_PL: `Aktualizuje Linkwarden do wersji 2.18.0.

- Wyszukiwanie pokazuje najpierw najlepsze wyniki i obsługuje dokładne frazy, AND, OR, grupowanie oraz wykluczanie słów.
- Banery cookie i reklamy są ukrywane przed archiwizacją strony. Każdy użytkownik może to wyłączyć w preferencjach Linkwarden.
- Przesyłanie plików przyjmuje samodzielne strony HTML.
- Linki bez podglądu mają kolorowy obraz zastępczy.
- Liczba prób logowania jest ograniczona dla każdego adresu klienta.

[Pełne informacje o wydaniu](https://github.com/linkwarden/linkwarden/releases/tag/v2.18.0)`,
    fr_FR: `Met à jour Linkwarden vers 2.18.0.

- La recherche affiche d’abord les meilleurs résultats et accepte les expressions exactes, AND, OR, les regroupements et les mots exclus.
- Les bannières de cookies et les publicités sont masquées avant l’archivage d’une page. Chaque utilisateur peut désactiver cette option dans les préférences de Linkwarden.
- L’envoi de fichiers accepte les pages HTML autonomes.
- Les liens sans aperçu affichent une image de substitution colorée.
- Les tentatives de connexion sont limitées par adresse client.

[Notes de version complètes](https://github.com/linkwarden/linkwarden/releases/tag/v2.18.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
