import { sdk } from './sdk'

export const uiPort = 3000
export const meiliPort = 7700
export const pgPort = 5432

// The user id Linkwarden treats as administrator; must match NEXT_PUBLIC_ADMIN.
export const adminUserId = 1

export const pgConfig = {
  imageId: 'postgres',
  dbVolume: sdk.volumes.db.id,
  mountpoint: '/var/lib/postgresql',
  pgdataPath: '/data',
  database: 'postgres',
  user: 'postgres',
} as const

export const pgDataDir = `${pgConfig.mountpoint}${pgConfig.pgdataPath}`

export const pgMounts = () =>
  sdk.Mounts.of().mountVolume({
    volume: sdk.volumes[pgConfig.dbVolume],
    subpath: null,
    mountpoint: pgConfig.mountpoint,
    readonly: false,
  })

export const pgEnv = (pgPassword: string) => ({
  PGDATA: pgDataDir,
  POSTGRES_USER: pgConfig.user,
  POSTGRES_DB: pgConfig.database,
  POSTGRES_PASSWORD: pgPassword,
})

export const databaseUrl = (pgPassword: string) =>
  `postgresql://${pgConfig.user}:${pgPassword}@127.0.0.1:${pgPort}/${pgConfig.database}`

// The worker indexes only links whose indexVersion is unset or stale.
export const clearLinkIndexVersionsSql = `DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_catalog.pg_attribute
    WHERE attrelid = pg_catalog.to_regclass('public."Link"')
      AND attname = 'indexVersion' AND NOT attisdropped
  ) THEN
    UPDATE public."Link" SET "indexVersion" = NULL WHERE "indexVersion" IS NOT NULL;
  END IF;
END;
$$;`
