import { sdk } from '../sdk'
import { dependencies } from '../dependencies'
import { setInterfaces } from '../interfaces'
import { versionGraph } from '../versions'
import { actions } from '../actions'
import { restoreInit } from '../backups'
import { seedFiles } from './seedFiles'
import { primaryUrlTask } from './primaryUrlTask'
import { taskDisableRegistration } from './taskDisableRegistration'
import { reindexOnRestore } from './reindexOnRestore'

export const init = sdk.setupInit(
  restoreInit,
  reindexOnRestore,
  versionGraph,
  setInterfaces,
  actions,
  dependencies,
  seedFiles,
  primaryUrlTask,
  taskDisableRegistration,
)

export const uninit = sdk.setupUninit(versionGraph)
