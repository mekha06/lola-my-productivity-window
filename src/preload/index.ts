import { contextBridge, ipcRenderer } from 'electron'
import type { IpcRendererEvent } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

import type {
  Reminder,
  CreateReminderInput,
  UpdateReminderInput,
  ReconciliationSummary
} from './reminder-types'

const api = {
  reminders: {
    getAll: (): Promise<Reminder[]> => ipcRenderer.invoke('reminders:get-all'),

    create: (input: CreateReminderInput): Promise<Reminder> =>
      ipcRenderer.invoke('reminders:create', input),

    update: (input: UpdateReminderInput): Promise<Reminder> =>
      ipcRenderer.invoke('reminders:update', input),

    complete: (id: string): Promise<void> => ipcRenderer.invoke('reminders:complete', id),

    delete: (id: string): Promise<void> => ipcRenderer.invoke('reminders:delete', id),

    onReconciliation: (callback: (summary: ReconciliationSummary) => void): (() => void) => {
      const listener = (_event: IpcRendererEvent, summary: ReconciliationSummary): void => {
        callback(summary)
      }

      ipcRenderer.on('reminders:reconciliation', listener)

      return () => {
        ipcRenderer.removeListener('reminders:reconciliation', listener)
      }
    }
  }
}

if (process.contextIsolated) {
  contextBridge.exposeInMainWorld('electron', electronAPI)
  contextBridge.exposeInMainWorld('api', api)
} else {
  window.electron = electronAPI
  window.api = api
}
