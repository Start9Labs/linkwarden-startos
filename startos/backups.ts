import { backup } from '@start9labs/start-sdk'
import { sdk } from './sdk'
import { storeJson } from './fileModels/store.json'
import { clearLinkIndexVersionsSql, pgConfig, pgEnv, pgMounts } from './utils'

// The SDK restore hook cannot restore into initdb's default postgres database.
const restorePostgres: backup.BackupHook = async (effects) => {
  const pgPassword = await storeJson.read((s) => s.pgPassword).once()
  if (!pgPassword) throw new Error('No pgPassword found in store.json')

  await sdk.SubContainer.withTemp(
    effects,
    { imageId: pgConfig.imageId },
    pgMounts(),
    'pg-restore',
    async (sub) => {
      const target = '/backup-target'
      const stagedDump = '/tmp/linkwarden-db.dump'
      await backup.mountBackupTarget(sub.rootfs, target)
      // withPgDump owns the persisted dump filename.
      await sub.execFail(
        ['cp', `${target}/${pgConfig.database}-db.dump`, stagedDump],
        { user: 'root', timeout: null },
      )
      await sub.execFail(['chown', pgConfig.user, stagedDump], { user: 'root' })
      await sub.writeFile(
        '/docker-entrypoint-initdb.d/01-linkwarden-restore.sh',
        `pg_restore --no-owner --no-privileges --exit-on-error --no-password -U "$POSTGRES_USER" -d "$POSTGRES_DB" "${stagedDump}"
docker_process_sql <<'SQL'
${clearLinkIndexVersionsSql}
SQL
`,
        { mode: 0o644 },
      )
      await sub.execFail(['docker-enforce-initdb.sh'], {
        user: 'root',
        env: pgEnv(pgPassword),
        timeout: null,
      })
    },
  )
}

export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.withPgDump({ ...pgConfig, password: null })
    .addVolume('main')
    .setPostRestore(restorePostgres),
)
