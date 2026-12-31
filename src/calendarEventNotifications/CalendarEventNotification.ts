import type { CalendarEvent } from "../calendarEvents/CalendarEvent.js"

type CalendarEventNotificationChangedBy = {
  name: string
  email?: string
  principalId?: string | null
  calendarAddress?: string | null
  [key: string]: unknown
}

export type CalendarEventNotification = {
  id: string
  created?: string
  changedBy?: CalendarEventNotificationChangedBy | null
  comment?: string
  type?: "created" | "updated" | "destroyed"
  calendarEventId?: string
  isDraft?: boolean
  event?: CalendarEvent | null
  eventPatch?: CalendarEvent | null
  [key: string]: unknown
}
