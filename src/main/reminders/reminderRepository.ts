import { randomUUID } from 'crypto'
import type Database from 'better-sqlite3'
import type {
  Reminder,
  CreateReminderInput,
  UpdateReminderInput
} from '../../preload/reminder-types'

type ReminderRow = {
  id: string
  title: string
  description: string | null
  due_at: string | null
  priority: 'low' | 'medium' | 'high'
  status: 'pending' | 'in-progress' | 'completed'
  source: 'dashboard' | 'conversation'
  progress_note: string | null
  created_at: string
  updated_at: string
}

function mapReminder(row: ReminderRow): Reminder {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? undefined,
    dueAt: row.due_at,
    priority: row.priority,
    status: row.status,
    source: row.source,
    progressNote: row.progress_note ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  }
}

export class ReminderRepository {
  constructor(private readonly db: Database.Database) {}

  getAll(): Reminder[] {
    const rows = this.db
      .prepare('SELECT * FROM reminders ORDER BY created_at DESC')
      .all() as ReminderRow[]

    return rows.map(mapReminder)
  }

  getById(id: string): Reminder | null {
    const row = this.db.prepare('SELECT * FROM reminders WHERE id = ?').get(id) as
      ReminderRow | undefined

    return row ? mapReminder(row) : null
  }

  create(input: CreateReminderInput): Reminder {
    const now = new Date().toISOString()
    const id = randomUUID()

    const transaction = this.db.transaction(() => {
      this.db
        .prepare(
          `
          INSERT INTO reminders (
            id, title, description, due_at,
            priority, status, source,
            created_at, updated_at
          )
          VALUES (?, ?, ?, ?, ?, 'pending', ?, ?, ?)
        `
        )
        .run(
          id,
          input.title,
          input.description ?? null,
          input.dueAt ?? null,
          input.priority ?? 'medium',
          input.source,
          now,
          now
        )

      this.recordHistory(id, 'created', 'Reminder created')
    })

    transaction()

    const reminder = this.getById(id)

    if (!reminder) {
      throw new Error('Failed to retrieve created reminder')
    }

    return reminder
  }

  update(input: UpdateReminderInput): Reminder {
    const existing = this.getById(input.id)

    if (!existing) {
      throw new Error('Reminder not found')
    }

    const now = new Date().toISOString()

    const updated = {
      title: input.title ?? existing.title,
      description: input.description ?? existing.description ?? null,
      dueAt: input.dueAt === undefined ? existing.dueAt : input.dueAt,
      priority: input.priority ?? existing.priority,
      status: input.status ?? existing.status,
      progressNote:
        input.progressNote === undefined ? (existing.progressNote ?? null) : input.progressNote
    }

    const transaction = this.db.transaction(() => {
      this.db
        .prepare(
          `
          UPDATE reminders
          SET
            title = ?,
            description = ?,
            due_at = ?,
            priority = ?,
            status = ?,
            progress_note = ?,
            updated_at = ?
          WHERE id = ?
        `
        )
        .run(
          updated.title,
          updated.description,
          updated.dueAt,
          updated.priority,
          updated.status,
          updated.progressNote,
          now,
          input.id
        )

      this.recordHistory(input.id, 'updated', 'Reminder updated')
    })

    transaction()

    const reminder = this.getById(input.id)

    if (!reminder) {
      throw new Error('Failed to retrieve updated reminder')
    }

    return reminder
  }

  complete(id: string): void {
    const existing = this.getById(id)

    if (!existing) {
      throw new Error('Reminder not found')
    }

    if (existing.status === 'completed') {
      return
    }

    const now = new Date().toISOString()

    const transaction = this.db.transaction(() => {
      this.db
        .prepare(
          `
          UPDATE reminders
          SET status = 'completed', updated_at = ?
          WHERE id = ?
        `
        )
        .run(now, id)

      this.recordHistory(id, 'completed', 'Reminder completed')
    })

    transaction()
  }

  delete(id: string): void {
    const transaction = this.db.transaction(() => {
      const result = this.db.prepare('DELETE FROM reminders WHERE id = ?').run(id)

      if (result.changes === 0) {
        throw new Error('Reminder not found')
      }
    })

    transaction()
  }

  private recordHistory(reminderId: string, action: string, details: string): void {
    this.db
      .prepare(
        `
        INSERT INTO reminder_history (
          id, reminder_id, action, details, created_at
        )
        VALUES (?, ?, ?, ?, ?)
      `
      )
      .run(randomUUID(), reminderId, action, details, new Date().toISOString())
  }
}
