import type Database from 'better-sqlite3'

export function initializeSchema(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS reminders (
      id TEXT PRIMARY KEY,

      title TEXT NOT NULL,
      description TEXT,

      due_at TEXT,

      priority TEXT NOT NULL DEFAULT 'medium'
        CHECK (priority IN ('low', 'medium', 'high')),

      status TEXT NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'in-progress', 'completed')),

      source TEXT NOT NULL
        CHECK (source IN ('dashboard', 'conversation')),

      progress_note TEXT,

      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_reminders_due_at
    ON reminders(due_at);

    CREATE INDEX IF NOT EXISTS idx_reminders_status
    ON reminders(status);

    CREATE TABLE IF NOT EXISTS reminder_history (
      id TEXT PRIMARY KEY,

      reminder_id TEXT NOT NULL,

      action TEXT NOT NULL
        CHECK (
          action IN (
            'created',
            'updated',
            'completed',
            'rescheduled',
            'progress-updated'
          )
        ),

      details TEXT,

      created_at TEXT NOT NULL,

      FOREIGN KEY (reminder_id)
        REFERENCES reminders(id)
        ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_reminder_history_reminder_id
    ON reminder_history(reminder_id);
  `)

  console.log('LolaCat database schema initialized.')
}
