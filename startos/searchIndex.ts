import { existsSync } from 'node:fs'
import { rm } from 'node:fs/promises'
import { T } from '@start9labs/start-sdk'
import { sdk } from './sdk'

/**
 * Empties the MeiliSearch index and clears every link's `indexVersion`.
 * Linkwarden's worker reindexes only links whose `indexVersion` is unset or
 * stale. The caller must run it while Postgres is stopped.
 */
export async function resetSearchIndex(effects: T.Effects) {
  if (existsSync(sdk.volumes.db.subpath('data/PG_VERSION')))
    await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'postgres' },
      sdk.Mounts.of().mountVolume({
        volume: sdk.volumes.db,
        subpath: null,
        mountpoint: '/var/lib/postgresql',
        readonly: false,
      }),
      'reset-search-index',
      (sub) =>
        sub.execFail(
          [
            'postgres',
            '--single',
            '-D',
            '/var/lib/postgresql/data',
            '-c',
            'exit_on_error=on',
            'postgres',
          ],
          {
            user: 'postgres',
            input: 'UPDATE "Link" SET "indexVersion" = NULL',
            timeout: null,
          },
        ),
    )
  await rm(sdk.volumes.search.subpath('data.ms'), {
    recursive: true,
    force: true,
  })
}
