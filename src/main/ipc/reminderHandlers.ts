import { ipcMain } from 'electron'
import type { ReminderService } from '../reminders/reminderService'

export function registerReminderHandlers(reminderService: ReminderService): void {
  // Retrieve all reminders
  ipcMain.handle('reminders:get-all', () => {
    return reminderService.getAll()
  })

  // Create a reminder
  ipcMain.handle('reminders:create', (_event, input) => {
    return reminderService.create(input)
  })

  // Update a reminder
  ipcMain.handle('reminders:update', (_event, input) => {
    return reminderService.update(input)
  })

  // Mark a reminder as completed
  ipcMain.handle('reminders:complete', (_event, id: string) => {
    reminderService.complete(id)
  })

  // Delete a reminder
  ipcMain.handle('reminders:delete', (_event, id: string) => {
    reminderService.delete(id)
  })
}
