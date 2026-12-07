import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import { getDatabase, closeDatabase } from './database/database'
import { ReminderRepository } from './reminders/reminderRepository'
import { ReminderService } from './reminders/reminderService'
import { registerReminderHandlers } from './ipc/reminderHandlers'

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 850,
    height: 760,
    minWidth: 700,
    minHeight: 650,
    show: false,
    autoHideMenuBar: true,
    resizable: true,
    center: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  const reminderRepository = new ReminderRepository(getDatabase())
  const reminderService = new ReminderService(reminderRepository)

  registerReminderHandlers(reminderService)
  // Set app user model ID
  electronApp.setAppUserModelId('com.electron')

  // Initialize SQLite database
  getDatabase()

  // Default keyboard shortcuts
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  // Create the application window
  createWindow()

  // Recreate window on macOS when activated
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// Close database when the application is quitting
app.on('before-quit', () => {
  closeDatabase()
})

// Quit when all windows are closed, except on macOS
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
