import { resetSearchIndex } from '../searchIndex'
import { sdk } from '../sdk'

// Backups leave out the `search` volume.
export const reindexOnRestore = sdk.setupOnInit(async (effects, kind) => {
  if (kind !== 'restore') return
  await resetSearchIndex(effects)
})
