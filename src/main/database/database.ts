import { app } from 'electron'
import Database from 'better-sqlite3'
import { join } from 'path'
import { initializeSchema } from './schema'

let db: Database.Database | null = null

export function getDatabase(): Database.Database {
  if (db) {
    return db
  }

  const databasePath = join(app.getPath('userData'), 'lolacat.db')

  db = new Database(databasePath)

  // Enable foreign key constraints
  db.pragma('foreign_keys = ON')

  // Improve reliability if the app closes unexpectedly
  db.pragma('journal_mode = WAL')

  // Create database tables and indexes
  initializeSchema(db)

  console.log('LolaCat database connected:', databasePath)

  return db
}

export function closeDatabase(): void {
  if (db) {
    db.close()
    db = null
  }
}
