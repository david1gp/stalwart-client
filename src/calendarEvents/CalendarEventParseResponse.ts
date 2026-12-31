import type { CalendarEvent } from "./CalendarEvent.js"

export type CalendarEventParseResponse = {
  accountId: string | number
  parsed?: Record<string, readonly CalendarEvent[]>
  notParsable?: readonly string[]
  notFound?: readonly unknown[]
}
