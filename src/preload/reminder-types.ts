import type { ElectronAPI } from '@electron-toolkit/preload'

export type ReminderStatus = 'pending' | 'in-progress' | 'completed'

export type ReminderPriority = 'low' | 'medium' | 'high'

export type ReminderSource = 'dashboard' | 'conversation'

export interface Reminder {
  id: string
  title: string
  description?: string
  dueAt: string | null
  priority: ReminderPriority
  status: ReminderStatus
  source: ReminderSource
  progressNote?: string
  createdAt: string
  updatedAt: string
}

export interface CreateReminderInput {
  title: string
  description?: string
  dueAt?: string | null
  priority?: ReminderPriority
  source: ReminderSource
}

export interface UpdateReminderInput {
  id: string
  title?: string
  description?: string
  dueAt?: string | null
  priority?: ReminderPriority
  status?: ReminderStatus
  progressNote?: string
}

export interface ReconciliationSummary {
  overdue: Reminder[]
  upcoming: Reminder[]
  checkedAt: string
}

export interface ReminderAPI {
  getAll: () => Promise<Reminder[]>
  create: (input: CreateReminderInput) => Promise<Reminder>
  update: (input: UpdateReminderInput) => Promise<Reminder>
  complete: (id: string) => Promise<void>
  onReconciliation: (callback: (summary: ReconciliationSummary) => void) => () => void
  delete: (id: string) => Promise<void>
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      reminders: ReminderAPI
    }
  }
}
