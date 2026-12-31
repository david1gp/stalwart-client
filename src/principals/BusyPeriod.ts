import type { CalendarEvent } from "../calendarEvents/CalendarEvent.js"

export type BusyPeriod = {
  utcStart: string
  utcEnd: string
  busyStatus?: "confirmed" | "tentative" | "unavailable"
  event?: CalendarEvent | null
  accountId?: string
}
