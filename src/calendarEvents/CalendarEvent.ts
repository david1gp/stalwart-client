type CalendarEventParticipant = {
  name?: string
  email?: string
  calendarUri?: string | null
  kind?: string
  role?: string
  participationStatus?: string
  expectReply?: boolean
  [key: string]: unknown
}

export type CalendarEvent = {
  id: string
  baseEventId?: string | null
  calendarIds?: Record<string, boolean>
  uid?: string
  title?: string
  description?: string | null
  start?: string
  timeZone?: string | null
  duration?: string
  status?: string
  freeBusyStatus?: string
  participants?: Record<string, CalendarEventParticipant>
  locations?: Record<string, unknown> | null
  links?: Record<string, unknown> | null
  recurrenceRules?: Record<string, unknown> | null
  excludedRecurrenceRules?: Record<string, unknown> | null
  recurrenceOverrides?: Record<string, CalendarEvent | null> | null
  replyTo?: Record<string, string> | null
  method?: string
  created?: string
  updated?: string
  metadata?: Record<string, unknown>
  privateMetadata?: Record<string, unknown>
  [key: string]: unknown
}
