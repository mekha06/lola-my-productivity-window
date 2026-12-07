import type {
  Reminder,
  CreateReminderInput,
  UpdateReminderInput
} from '../../preload/reminder-types'

import { ReminderRepository } from './reminderRepository'

export class ReminderService {
  constructor(private readonly repository: ReminderRepository) {}

  getAll(): Reminder[] {
    return this.repository.getAll()
  }

  getById(id: string): Reminder | null {
    this.validateId(id)
    return this.repository.getById(id)
  }

  create(input: CreateReminderInput): Reminder {
    // Validate title
    const title = input.title?.trim()

    if (!title) {
      throw new Error('Reminder title cannot be empty')
    }

    // Validate source
    if (!['dashboard', 'conversation'].includes(input.source)) {
      throw new Error('Invalid reminder source')
    }

    // Validate priority
    const priority = input.priority ?? 'medium'

    if (!['low', 'medium', 'high'].includes(priority)) {
      throw new Error('Invalid reminder priority')
    }

    // Validate deadline
    if (input.dueAt !== undefined && input.dueAt !== null) {
      this.validateDate(input.dueAt)
    }

    return this.repository.create({
      ...input,
      title,
      priority
    })
  }

  update(input: UpdateReminderInput): Reminder {
    this.validateId(input.id)

    const existing = this.repository.getById(input.id)

    if (!existing) {
      throw new Error('Reminder not found')
    }

    if (input.title !== undefined && !input.title.trim()) {
      throw new Error('Reminder title cannot be empty')
    }

    if (input.priority !== undefined && !['low', 'medium', 'high'].includes(input.priority)) {
      throw new Error('Invalid reminder priority')
    }

    if (
      input.status !== undefined &&
      !['pending', 'in-progress', 'completed'].includes(input.status)
    ) {
      throw new Error('Invalid reminder status')
    }

    if (input.dueAt !== undefined && input.dueAt !== null) {
      this.validateDate(input.dueAt)
    }

    return this.repository.update({
      ...input,
      title: input.title?.trim()
    })
  }

  complete(id: string): void {
    this.validateId(id)
    this.repository.complete(id)
  }

  delete(id: string): void {
    this.validateId(id)
    this.repository.delete(id)
  }

  private validateId(id: string): void {
    if (!id || !id.trim()) {
      throw new Error('Reminder ID is required')
    }
  }

  private validateDate(date: string): void {
    const timestamp = Date.parse(date)

    if (Number.isNaN(timestamp)) {
      throw new Error('Invalid reminder date')
    }
  }
}
