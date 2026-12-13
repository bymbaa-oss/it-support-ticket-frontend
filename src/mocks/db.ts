import type { HistoryEntry, Ticket, TicketComment } from '@/types'
import { seedComments, seedHistory, seedTickets } from './data'

interface Database {
  tickets: Ticket[]
  comments: TicketComment[]
  history: HistoryEntry[]
}

const KEY = 'it-support-mock-db'
const seed = (): Database =>
  structuredClone({ tickets: seedTickets, comments: seedComments, history: seedHistory })

const load = (): Database => {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Database) : seed()
  } catch {
    return seed()
  }
}

export let db: Database = load()

export const saveDb = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(db))
  } catch {
    // storage боломжгүй бол зөвхөн санах ойд хадгална
  }
}

export const resetDb = () => {
  db = seed()
  saveDb()
}
